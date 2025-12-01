import { chatModel } from "@/app/lib/openai";

export async function GET() {
  const res = await chatModel.invoke('Say "pong"');
  return Response.json({ answer: res.content });
}
