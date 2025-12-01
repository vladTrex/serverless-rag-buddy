import { getCollection } from "@/app/lib/astradb";

export async function GET() {
  try {
    const col = await getCollection();

    const cursor = col.find({}, { limit: 1 });
    const existing = await cursor.toArray();

    if (existing.length > 0) {
      return Response.json({
        ok: true,
        status: "collection-exists",
        count: existing.length,
      });
    }

    const id = `test-${Date.now()}`;
    const text = "Hello world astra!";

    await col.insertOne({
      _id: id,
      message: text,
      createdAt: new Date().toISOString(),
      $vectorize: text,
    });

    return Response.json({
      ok: true,
      status: "collection-empty-created-first-document",
      id,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return Response.json(
      {
        ok: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
