# AI Evaluation Report

## Status

**Not run.** The generator prepares 100 structured AI evaluation cases covering
student profile, team formation, project mentor, knowledge retrieval, and career
matching. Their status is explicitly `not-run`.

No Gemini calls, GitHub requests, retrieval-quality scoring, citation checks,
latency measurements, or abstention measurements were performed. This avoids
external calls and fabricated model-quality metrics while no isolated
integration environment or dedicated AI test credentials are configured.

The application currently contains:

- Explainable lexical scoring for team and opportunity matching.
- Permission-filtered lexical document retrieval and optional Gemini generation
  for Ask Commune.
- Optional Gemini generation for Project Mentor.
- Rule-based resume skill extraction.
- Live public GitHub API lookup in Proof of Work.

These existing implementations were not replaced by hardcoded QA responses.
Evaluation results and pass percentages are intentionally not reported.
