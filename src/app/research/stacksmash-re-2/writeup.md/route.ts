import { readFileSync } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export function GET() {
  const source = readFileSync(
    path.join(process.cwd(), "src/content/research/stacksmash-re-2-writeup.md"),
    "utf8"
  );
  return new Response(source, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
}
