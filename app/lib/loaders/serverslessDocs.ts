import { DataAPIClient } from "@datastax/astra-db-ts";
const {
  ASTRA_DB_APPLICATION_TOKEN,
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_API = "",
} = process.env;

const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN);
const db = client.db(ASTRA_DB_API, { namespace: ASTRA_DB_NAMESPACE });

export const SERVERLESS_DOCS_URLS = [
  "https://www.serverless.com/framework/docs/guides/getting-started",
  "https://www.serverless.com/framework/docs/providers/aws/guide/intro",
  "https://www.serverless.com/framework/docs/providers/aws/guide/functions",
  "https://www.serverless.com/framework/docs/providers/aws/guide/events",
  "https://www.serverless.com/framework/docs/providers/aws/guide/services",
  "https://www.serverless.com/framework/docs/providers/aws/guide/resources",
];

export async function loadServerlessPage(url: string) {}
