import { DataAPIClient } from "@datastax/astra-db-ts";
const {
  ASTRA_DB_APPLICATION_TOKEN,
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_API = "",
  ASTRA_DB_COLLECTION = "serverless_docs",
} = process.env;

const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN);
const db = client.db(ASTRA_DB_API, { namespace: ASTRA_DB_NAMESPACE });

export async function getCollection() {
  return db.collection(ASTRA_DB_COLLECTION);
}
