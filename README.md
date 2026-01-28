# Neon AI Nexus 🚀

A premium boilerplate and demonstration of a modern AI-first architectural stack. Designed for speed, scalability, and developer experience.

## The Stack
- **Frontend**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + Shadcn UI
- **AI**: Vercel AI SDK v5 (Tool Calling + Streaming)
- **Database**: Neon Postgres (Serverless) + Prisma ORM
- **State**: React Server Components + Actions
- **Infrastructure**: Vercel Edge Functions

## Key Features
- **Intelligent Data Interaction**: Natural language queries over your Postgres data using AI tool calling.
- **Sandboxed Execution**: Isolated environments for AI-generated code snippets.
- **Zero-Latency UI**: Optimistic updates and streaming responses for a "snappy" feel.
- **Neon Branching**: Automatic database schema branching that follows your Git workflow.

## Demonstration Focus
This project specifically showcases:
1. **Context Management**: Effectively passing business context to the LLM without token bloat.
2. **Type-Safe AI**: Using Zod with the AI SDK to ensure model outputs match your database schema.
3. **Performance**: Achieving <100ms INP even with complex AI interactions.

---
*Built for the founding engineer application for Lovable/Base44.*
