### 🚀 Serverless RAG Assistant

### Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to use the RAG bot.

### 📥 Ingestion Endpoint
`GET /api/ingest`
Loads Serverless docs → splits → stores in Astra with $vectorize.

### 🔧 Environment Variables
Create .env.local and add:
```
OPENAI_API_KEY=your-key
ASTRA_DB_API=your-url
ASTRA_DB_APPLICATION_TOKEN=your-token
ASTRA_DB_NAMESPACE=default_keyspace
ASTRA_DB_COLLECTION=serverless_docs
```

### 🔌 API Endpoints

GET /api/ping-openai
GET /api/ping-astra
GET /api/ingest
POST /api/rag

### Roadmap
- [] Local file ingestion 
- [] Reranking after retrieval
- [] Conversational memory
- [] Hybrid Retrieval
- [] GitHub Actions: scheduled ingestion (CRON)
- [] Rate limiting for /api/rag
- [] Add authentication using NextAuth (GitHub OAuth)
- [] Add `/admin` dashboard (protected page)