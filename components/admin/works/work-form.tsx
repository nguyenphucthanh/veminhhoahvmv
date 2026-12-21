"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useAction, useMutation } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { StarIcon, Trash2Icon } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { IMAGES_MAX } from "@/convex/model/works";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { errorMessage } from "@/lib/course";

type Work = NonNullable<FunctionReturnType<typeof api.works.get>>;

// Either an already stored image, or a new file uploaded when saving.
type Item = { key: string } & (
  { image: Doc<"works">["images"][number]; url: string | null } | { file: File }
);

export function WorkForm({ work }: { work?: Work }) {
  const router = useRouter();
  const create = useMutation(api.works.create);
  const update = useMutation(api.works.update);
  const generateUploadUrl = useMutation(api.works.generateUploadUrl);
  const compress = useAction(api.images.compressWork);

  const [title, setTitle] = useState(work?.title ?? "");
  const [authorName, setAuthorName] = useState(work?.authorName ?? "");
  const [items, setItems] = useState<Item[]>(() =>
    (work?.images ?? []).map(({ url, thumbnailUrl, ...image }) => ({
      key: image.imageId,
      image,
      url: thumbnailUrl ?? url,
    })),
  );
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function uploadImage(file: File) {
    const response = await fetch(await generateUploadUrl(), {
      method: "POST",
      headers: { "Content-Type": file.type },
      body: file,
    });
    if (!response.ok) throw new Error("Upload failed");
    const { storageId } = (await response.json()) as {
      storageId: Id<"_storage">;
    };
    return await compress({ storageId });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (items.length === 0) {
      setError("Vui lòng thêm ít nhất một ảnh.");
      return;
    }
    setPending(true);
    try {
      const images = [];
      for (const item of items) {
        if ("image" in item) {
          images.push(item.image);
          continue;
        }
        const image = await uploadImage(item.file);
        images.push(image);
        // Kept so that retrying after a failed save does not upload again.
        const url = URL.createObjectURL(item.file);
        setItems((current) =>
          current.map((other) =>
            other.key === item.key ? { key: item.key, image, url } : other,
          ),
        );
      }
      const values = { title, authorName, images };
      if (work) await update({ id: work._id, ...values });
      else await create(values);
      toast.add({ title: "Đã lưu tác phẩm", type: "success" });
      router.push("/admin/tac-pham");
    } catch (caught) {
      setError(errorMessage(caught));
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-8">
      <h2 className="text-xl font-semibold">
        {work ? "Sửa tác phẩm" : "Thêm tác phẩm"}
      </h2>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Tên tác phẩm</FieldLabel>
          <Input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={200}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="author-name">Tên tác giả</FieldLabel>
          <Input
            id="author-name"
            value={authorName}
            onChange={(event) => setAuthorName(event.target.value)}
            maxLength={100}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="images">Hình ảnh</FieldLabel>
          {items.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {items.map((item, index) => (
                <li key={item.key} className="flex flex-col gap-2">
                  <Preview item={item} alt={`Ảnh ${index + 1}`} />
                  <div className="flex items-center justify-between gap-2">
                    {index === 0 ? (
                      <Badge>Ảnh bìa</Badge>
                    ) : (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Đặt ảnh ${index + 1} làm ảnh bìa`}
                        title="Đặt làm ảnh bìa"
                        disabled={pending}
                        onClick={() =>
                          setItems((current) => [
                            item,
                            ...current.filter((other) => other !== item),
                          ])
                        }
                      >
                        <StarIcon />
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Gỡ ảnh ${index + 1}`}
                      title="Gỡ ảnh"
                      disabled={pending}
                      onClick={() =>
                        setItems((current) =>
                          current.filter((other) => other !== item),
                        )
                      }
                    >
                      <Trash2Icon />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <Input
            id="images"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            disabled={pending}
            onChange={(event) => {
              const added = Array.from(event.target.files ?? [], (file) => ({
                key: crypto.randomUUID(),
                file,
              }));
              setItems((current) =>
                [...current, ...added].slice(0, IMAGES_MAX),
              );
              // Lets the same file be chosen again after removing it.
              event.target.value = "";
            }}
          />
          <FieldDescription>
            Tối đa {IMAGES_MAX} ảnh, mỗi ảnh 20 MB.
          </FieldDescription>
        </Field>
        <FieldError>{error}</FieldError>
      </FieldGroup>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending && <Spinner data-icon="inline-start" />}
          Lưu
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/tac-pham" />}
        >
          Hủy
        </Button>
      </div>
    </form>
  );
}

function Preview({ item, alt }: { item: Item; alt: string }) {
  const file = "file" in item ? item.file : null;
  // The URL lives exactly as long as the element. Creating it during render and
  // revoking it in an effect breaks in Strict Mode, which re-runs effects.
  const showFile = useCallback(
    (img: HTMLImageElement | null) => {
      if (!img || !file) return;
      const url = URL.createObjectURL(file);
      img.src = url;
      return () => URL.revokeObjectURL(url);
    },
    [file],
  );

  return (
    <AspectRatio ratio={1}>
      {file && (
        // A local file has nothing for next/image to optimize.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={showFile}
          alt={alt}
          className="size-full rounded-lg object-cover"
        />
      )}
      {"url" in item && item.url && (
        <Image
          src={item.url}
          alt={alt}
          fill
          unoptimized
          className="rounded-lg object-cover"
        />
      )}
    </AspectRatio>
  );
}
