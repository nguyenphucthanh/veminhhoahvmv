"use client";

import { Preloaded, useMutation, usePreloadedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home({
  preloaded,
}: {
  preloaded: Preloaded<typeof api.myFunctions.listNumbers>;
}) {
  const data = usePreloadedQuery(preloaded);
  const addNumber = useMutation(api.myFunctions.addNumber);
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-xl font-semibold">
              Dữ liệu tải từ trình duyệt (tự cập nhật)
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <pre>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </CardContent>
      </Card>
      <Button
        className="self-center"
        onClick={() => {
          void addNumber({ value: Math.floor(Math.random() * 10) });
        }}
      >
        Thêm số ngẫu nhiên
      </Button>
    </>
  );
}
