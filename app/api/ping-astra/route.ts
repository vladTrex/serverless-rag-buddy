import { getCollection } from "@/app/lib/astradb";

export async function GET() {
  try {
    const col = await getCollection();
    const id = `test-${Date.now()}`;

    await col.insertOne({
      _id: id,
      message: "Hello world astra!",
      ts: new Date().toISOString(),
    });
    return Response.json({ ok: true, id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({
      ok: false,
      error: message,
    });
  }
}
