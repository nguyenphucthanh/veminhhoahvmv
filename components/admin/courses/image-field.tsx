"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { Trash2Icon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ImageField({
  id,
  url,
  hasImage,
  file,
  onSelect,
  onRemove,
}: {
  id: string;
  url: string | null;
  hasImage: boolean;
  file: File | null;
  onSelect: (file: File) => void;
  onRemove: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const localUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );
  useEffect(
    () => () => {
      if (localUrl) URL.revokeObjectURL(localUrl);
    },
    [localUrl],
  );
  const preview = localUrl ?? (hasImage ? url : null);

  return (
    <div className="flex flex-col gap-2">
      {preview && (
        <AspectRatio ratio={16 / 9}>
          <Image
            src={preview}
            alt="Ảnh đại diện"
            fill
            unoptimized
            className="rounded-lg object-cover"
          />
        </AspectRatio>
      )}
      <Input
        ref={input}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => {
          const selected = event.target.files?.[0];
          if (selected) onSelect(selected);
        }}
      />
      {(file || hasImage) && (
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (input.current) input.current.value = "";
              onRemove();
            }}
          >
            <Trash2Icon data-icon="inline-start" />
            Gỡ ảnh
          </Button>
        </div>
      )}
    </div>
  );
}
