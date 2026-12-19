# AI/ML Documentation

## Implemented baselines

### Team ranking

For a project candidate, the system computes normalized exact skill coverage, exact interest overlap, and a bounded unique-skill diversity proxy. The weighted score is:

`0.55 * skill coverage + 0.25 * interest overlap + 0.20 * diversity`

The API includes matched skills, missing skills, factor scores, and a textual explanation. This baseline is not claimed to use semantic embeddings or learned ranking.

### Career gap and resume parsing

Career gaps compare normalized profile skills with requested role skills. Resume text extraction uses a fixed technology catalog and text matching. It does not verify skills.

### Ask Commune

Retrieval is permission-first and uses exact normalized term overlap plus title overlap. Results are source-cited with excerpts. It is not hybrid dense/BM25 retrieval and does not use an LLM or cross-encoder.

## Gemini orchestration

Ask Commune sends authorized retrieved excerpts and the user query to Gemini for grounded response generation. Citations refer to the retrieved source list. If no authorized source matches or Gemini is unavailable, the API returns an insufficient-context or source-excerpt fallback instead of presenting generated text as evidence.

The current local integration was verified with the configured `gemini-3.5-flash-lite` model and returned an authenticated source-grounded answer.

## Evaluation status

No fabricated Precision, Recall, NDCG, faithfulness, or retrieval metrics are reported. Synthetic and consented evaluation datasets plus a reproducible benchmark harness remain future work.
