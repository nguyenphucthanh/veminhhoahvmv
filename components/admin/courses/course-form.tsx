"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAction, useMutation } from "convex/react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { DatePicker } from "@/components/admin/courses/date-picker";
import { ImageField } from "@/components/admin/courses/image-field";
import { RichTextEditor } from "@/components/admin/courses/rich-text-editor";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { errorMessage, WEEKDAYS } from "@/lib/course";

export function CourseForm({
  course,
}: {
  course?: Doc<"courses"> & { imageUrl: string | null };
}) {
  const router = useRouter();
  const create = useMutation(api.courses.create);
  const update = useMutation(api.courses.update);
  const generateUploadUrl = useMutation(api.courses.generateUploadUrl);
  const compress = useAction(api.images.compress);

  const [title, setTitle] = useState(course?.title ?? "");
  const [details, setDetails] = useState(course?.details ?? "");
  const [imageId, setImageId] = useState(course?.imageId);
  // A newly chosen file, uploaded only when the form is saved.
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [startDate, setStartDate] = useState(course?.startDate ?? "");
  const [endDate, setEndDate] = useState(course?.endDate ?? "");
  // `key` keeps each row's inputs attached to it when another row is removed.
  const [slots, setSlots] = useState(() =>
    (course?.timetable ?? []).map((slot) => ({
      ...slot,
      key: crypto.randomUUID(),
    })),
  );
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function changeSlot(key: string, change: Partial<(typeof slots)[number]>) {
    setSlots((current) =>
      current.map((slot) => (slot.key === key ? { ...slot, ...change } : slot)),
    );
  }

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
    setPending(true);
    try {
      let savedImageId = imageId;
      if (imageFile) {
        savedImageId = await uploadImage(imageFile);
        // Kept so that retrying after a failed save does not upload again.
        setImageId(savedImageId);
        setImageFile(null);
      }
      const values = {
        title,
        details,
        imageId: savedImageId,
        startDate,
        endDate,
        timetable: slots.map(({ weekday, startTime, endTime }) => ({
          weekday,
          startTime,
          endTime,
        })),
      };
      if (course) await update({ id: course._id, ...values });
      else await create(values);
      toast.add({ title: "Đã lưu khóa học", type: "success" });
      router.push("/admin/khoa-hoc");
    } catch (caught) {
      setError(errorMessage(caught));
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-8">
      <h2 className="text-xl font-semibold">
        {course ? "Sửa khóa học" : "Thêm khóa học"}
      </h2>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Tên khóa học</FieldLabel>
          <Input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={200}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="featured-image">Ảnh đại diện</FieldLabel>
          <ImageField
            id="featured-image"
            url={course?.imageUrl ?? null}
            hasImage={imageId !== undefined}
            file={imageFile}
            onSelect={setImageFile}
            onRemove={() => {
              setImageFile(null);
              setImageId(undefined);
            }}
          />
        </Field>
        <Field>
          <FieldLabel>Chi tiết</FieldLabel>
          <RichTextEditor
            label="Chi tiết"
            value={details}
            onChange={setDetails}
          />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="start-date">Ngày bắt đầu</FieldLabel>
            <DatePicker
              id="start-date"
              value={startDate}
              onChange={setStartDate}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="end-date">Ngày kết thúc</FieldLabel>
            <DatePicker
              id="end-date"
              value={endDate}
              onChange={setEndDate}
              min={startDate}
            />
          </Field>
        </div>
        <FieldSet>
          <FieldLegend variant="label">Thời khóa biểu</FieldLegend>
          {slots.map((slot) => (
            <div key={slot.key} className="flex flex-wrap items-center gap-2">
              <NativeSelect
                aria-label="Thứ"
                value={slot.weekday}
                onChange={(event) =>
                  changeSlot(slot.key, {
                    weekday: Number(event.target.value),
                  })
                }
              >
                {WEEKDAYS.map((day) => (
                  <NativeSelectOption key={day.value} value={day.value}>
                    {day.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <div className="w-32">
                <Input
                  type="time"
                  aria-label="Giờ bắt đầu"
                  value={slot.startTime}
                  onChange={(event) =>
                    changeSlot(slot.key, { startTime: event.target.value })
                  }
                  required
                />
              </div>
              <span aria-hidden>–</span>
              <div className="w-32">
                <Input
                  type="time"
                  aria-label="Giờ kết thúc"
                  value={slot.endTime}
                  onChange={(event) =>
                    changeSlot(slot.key, { endTime: event.target.value })
                  }
                  required
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Xóa buổi học"
                onClick={() =>
                  setSlots((current) =>
                    current.filter((item) => item.key !== slot.key),
                  )
                }
              >
                <Trash2Icon />
              </Button>
            </div>
          ))}
          <div>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setSlots((current) => [
                  ...current,
                  {
                    key: crypto.randomUUID(),
                    weekday: 0,
                    startTime: "",
                    endTime: "",
                  },
                ])
              }
            >
              <PlusIcon data-icon="inline-start" />
              Thêm buổi học
            </Button>
          </div>
        </FieldSet>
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
          render={<Link href="/admin/khoa-hoc" />}
        >
          Hủy
        </Button>
      </div>
    </form>
  );
}
