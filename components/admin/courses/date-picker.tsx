"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { vi } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatDate, toDate, toDateString } from "@/lib/course";

export function DatePicker({
  id,
  value,
  onChange,
  min,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = value ? toDate(value) : undefined;
  const thisYear = new Date().getFullYear();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button id={id} variant="outline" />}>
        <CalendarIcon data-icon="inline-start" />
        {value ? formatDate(value) : "Chọn ngày"}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <Calendar
          mode="single"
          locale={vi}
          captionLayout="dropdown"
          startMonth={new Date(thisYear - 5, 0)}
          endMonth={new Date(thisYear + 5, 11)}
          defaultMonth={selected ?? (min ? toDate(min) : undefined)}
          selected={selected}
          disabled={min ? { before: toDate(min) } : undefined}
          onSelect={(date) => {
            if (!date) return;
            onChange(toDateString(date));
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
