import publications from "@/data/research/publications.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(publications, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
}
