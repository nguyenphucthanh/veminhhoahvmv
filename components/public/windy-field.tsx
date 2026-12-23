"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/bottom-bg.webp";

const VERT = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

// Wind = shear, not ripple. Roots (bottom edge) stay put, blade tips
// (~v.y 0.2) lean most, hills fade out. Phase depends on x only, so whole
// columns lean together; a y-dependent phase is what makes it look like water.
// Gusts push one way (g² ≥ 0) and relax back, like real grass.
const FRAG = `
precision mediump float;
uniform sampler2D img;
uniform float t;
varying vec2 v;
void main() {
  float lean = smoothstep(0.0, 0.2, v.y) * (1.0 - smoothstep(0.25, 0.6, v.y));
  float g = 0.5 + 0.35 * sin(v.x * 2.0 - t * 0.7) + 0.15 * sin(v.x * 5.3 - t * 1.3);
  float flick = 0.9 + 0.1 * sin(t * 2.3 + v.x * 14.0);
  float dx = -0.006 * (0.25 + 0.75 * g * g) * flick * lean;
  gl_FragColor = texture2D(img, vec2(v.x + dx, v.y));
}`;

// Drifting pollen / dandelion seeds, drawn on a 2D canvas over the grass.
type Seed = { x: number; y: number; r: number; s: number; p: number };
const SEEDS = Array.from({ length: 28 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 3.5 + Math.random() * 3.5,
  s: 0.015 + Math.random() * 0.03,
  p: Math.random() * Math.PI * 2,
})) satisfies Seed[];

export function WindyField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seedRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const seedCanvas = seedRef.current;
    const ctx = seedCanvas?.getContext("2d");
    if (!canvas || !seedCanvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tLoc = gl.getUniformLocation(prog, "t");

    let raf = 0;
    let visible = false;
    let disposed = false;
    const start = performance.now();

    const frame = () => {
      const t = (performance.now() - start) / 1000;
      gl.uniform1f(tLoc, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Stateless: position is a pure function of time, wraps around.
      const { width: w, height: h } = seedCanvas;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgb(255, 253, 235)";
      // warm soft shadow so seeds read against the light-green grass
      ctx.shadowColor = "rgba(90, 70, 20, 0.45)";
      ctx.shadowBlur = w / 400;
      for (const d of SEEDS) {
        const x = ((d.x + d.s * t + 0.02 * Math.sin(t * 0.8 + d.p)) % 1) * w;
        const y = (1 - ((d.y + d.s * 0.4 * t) % 1)) * h + 6 * Math.sin(t * 1.7 + d.p);
        ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t + d.p) ** 2;
        ctx.beginPath();
        ctx.arc(x, y, d.r * (w / 1200), 0, Math.PI * 2);
        ctx.fill();
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const resize = () => {
      // ponytail: cap at source width, more pixels add nothing
      const w = Math.min(canvas.clientWidth * devicePixelRatio, 2048);
      canvas.width = w;
      canvas.height = w / 3;
      seedCanvas.width = w;
      seedCanvas.height = w / 3;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!raf) frame();
    };
    const ro = new ResizeObserver(resize);

    // Only animate while on screen; the field sits at the page bottom.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) frame();
    });

    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      ro.observe(canvas);
      io.observe(canvas);
      setLive(true);
    };
    image.src = SRC;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 aspect-[3/1] bg-cover bg-bottom ${live ? "" : "bg-[url(/bottom-bg.webp)]"}`}
    >
      <canvas ref={canvasRef} className="size-full" />
      <canvas ref={seedRef} className="absolute inset-0 size-full" />
    </div>
  );
}
