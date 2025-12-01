import { ChatOpenAI } from "@langchain/openai";

const { OPENAI_API_KEY } = process.env;

export const chatModel = new ChatOpenAI({
  model: "gpt-4.1-mini",
  apiKey: OPENAI_API_KEY,
});
