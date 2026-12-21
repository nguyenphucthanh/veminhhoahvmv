import Home from "./inner";
import { preloadQuery, preloadedQueryResult } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ServerPage() {
  const preloaded = await preloadQuery(api.myFunctions.listNumbers, {
    count: 3,
  });

  const data = preloadedQueryResult(preloaded);

  return (
    <>
      <h1 className="text-center text-2xl font-semibold">Convex + Next.js</h1>
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-xl font-semibold">
              Dữ liệu tải từ máy chủ (không tự cập nhật)
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <pre>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </CardContent>
      </Card>
      <Home preloaded={preloaded} />
    </>
  );
}
