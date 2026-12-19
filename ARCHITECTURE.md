# Architecture

## Components

- React/Vite frontend (`Frontend/`)
- Express/MongoDB API (`Backend/`)
- Socket.IO real-time transport
- MongoDB domain models
- In-process explainable recommendation and retrieval baselines

## Added domains

Users and organizations, projects, tasks, challenges, opportunities, and RAG documents. Project and RAG operations are exposed through versioned `/api/v1` routes.

## Team recommendation

The baseline ranks candidates by required-skill coverage (55%), shared project interests (25%), and a bounded diversity proxy (20%). It returns matched skills, gaps, per-factor breakdown, and an explanation.

## RAG baseline

Ask Commune filters documents by public or allowed-user/organization visibility, performs lexical overlap ranking, and returns source excerpts with the response. This is a retrieval baseline, not a claim of embedding/vector reranking or LLM faithfulness.

## Remaining architectural work

A separate FastAPI AI service, embeddings/vector store, BM25/cross-encoder reranking, Redis caching, background workers, and production deployment are explicitly future implementation work unless their dependencies and datasets are available.
