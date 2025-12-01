"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<
    { question: string; answer: string }[]
  >([]);

  async function sendQuery() {
    if (!query.trim()) return;

    setLoading(true);
    setAnswer("");

    const res = await fetch("/api/rag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();

    if (data.ok) {
      setAnswer(data.answer);
      setHistory((prev) => [...prev, { question: query, answer: data.answer }]);
    } else {
      setAnswer("Error: " + data.error);
    }

    setLoading(false);
  }

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col gap-6 pt-10">
      <h1 className="text-2xl font-semibold text-center">
        Serverless RAG Assistant
      </h1>

      <div className="flex flex-col gap-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about Serverless Framework..."
          className="w-full p-3 rounded border border-gray-300 bg-transparent resize-none h-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={sendQuery}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 transition text-white font-medium py-2 rounded disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
      </div>

      {answer && (
        <div className="p-4 border rounded bg-gray-50 dark:bg-gray-900 dark:border-gray-700">
          <h2 className="font-medium mb-2">Answer</h2>
          <p className="leading-relaxed whitespace-pre-line">{answer}</p>
        </div>
      )}

      {history.length > 0 && (
        <div className="border-t pt-4 mt-4">
          <h3 className="font-medium mb-2">Conversation</h3>

          <div className="flex flex-col gap-4">
            {history.map((item, i) => (
              <div
                key={i}
                className="p-3 border rounded bg-gray-50 dark:bg-gray-900 dark:border-gray-700"
              >
                <p className="text-sm text-gray-500 mb-1">Q: {item.question}</p>
                <p>A: {item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
