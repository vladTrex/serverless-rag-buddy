import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export const SERVERLESS_DOCS_URLS = [
  "https://www.serverless.com/framework/docs/guides/getting-started",
  "https://www.serverless.com/framework/docs/providers/aws/guide/intro",
  "https://www.serverless.com/framework/docs/providers/aws/guide/functions",
  "https://www.serverless.com/framework/docs/providers/aws/guide/events",
  "https://www.serverless.com/framework/docs/providers/aws/guide/services",
  "https://www.serverless.com/framework/docs/providers/aws/guide/resources",
];

export async function loadServerlessPage(url: string) {
  const loader = new PuppeteerWebBaseLoader(url, {
    launchOptions: { headless: true },
    gotoOptions: { waitUntil: "networkidle0" },
    async evaluate(page) {
      const el = await page.$("main")
      if (!el) return ""
      return el.evaluate((node: HTMLElement) => (node as HTMLElement).innerText)
    },
  })

  const docs = await loader.load();
  return docs.map((d) => d.pageContent).join("\n");
}
export async function loadSampleData() {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  const chunks: { url: string; chunk: string }[] = [];

  for (const url of SERVERLESS_DOCS_URLS) {
    const text = await loadServerlessPage(url);
    const split = await splitter.splitText(text);

    for (const c of split) {
      chunks.push({ url, chunk: c });
    }
  }

  return chunks;
}
