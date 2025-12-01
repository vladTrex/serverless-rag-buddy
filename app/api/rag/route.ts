import { getCollection } from "@/app/lib/astradb";
import { chatModel } from "@/app/lib/openai";

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return Response.json(
        { ok: false, error: "Query is required" },
        { status: 400 }
      );
    }

    const col = await getCollection();

    const cursor = col.find(
      {},
      {
        sort: { $vectorize: query },
        limit: 4,
      }
    );

    const docs = await cursor.toArray();

    const context = docs
      .map((doc, i) => `Chunk ${i + 1}:\n${doc.text}`)
      .join("\n\n");

    const prompt = `
Use the provided context to answer the user question.
If the answer is not in the context, say you don't know.

Context:
${context}

Question:
${query}
`;

    const completion = await chatModel.invoke(prompt);

    return Response.json({
      ok: true,
      answer: completion.content,
      found: docs.length,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}

/*
curl -X POST http://localhost:3000/api/rag \
  -H "Content-Type: application/json" \
  -d '{"query": "How do Serverless Framework functions work?"}'
*/