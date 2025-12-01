import { getCollection } from "@/app/lib/astradb";
import { loadSampleData } from "@/app/lib/loaders/serverslessDocs";

export async function GET() {
  try {
    const col = await getCollection();
    const chunks = await loadSampleData();

    let count = 0;

    for (const { url, chunk } of chunks) {
      await col.insertOne({
        url,
        text: chunk,
        createdAt: new Date().toISOString(),
        $vectorize: chunk,
      });

      count++;
    }

    return Response.json({ ok: true, inserted: count });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
