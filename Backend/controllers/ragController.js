import RagDocument from '../models/ragDocumentModel.js';

const terms = (text = '') => String(text).toLowerCase().match(/[a-z0-9+#.]{3,}/g) || [];

async function generateWithGemini(query, snippets) {
  const apiUrl = process.env.GEMINI_API_URL;
  const model = process.env.GEMINI_MODEL;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiUrl || !model || !apiKey) return null;

  const context = snippets.length
    ? snippets.map((item, index) => `[${index + 1}] ${item.title}\n${item.excerpt}`).join('\n\n')
    : 'No retrieved Commune sources were available.';

  const prompt = `You are the Ask Commune assistant for a university collaboration platform. Answer the user's question clearly and professionally. Use only the retrieved context below. If the context does not contain enough information, say that directly and ask for a more specific question. Do not invent facts, opportunities, hiring outcomes, or citations. Cite supporting sources using bracketed numbers like [1] only when they appear in the context.\n\nRETRIEVED CONTEXT:\n${context}\n\nUSER QUESTION:\n${query}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(`${apiUrl}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, topP: 0.8, maxOutputTokens: 700 },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`Gemini API returned ${response.status}: ${details.slice(0, 500)}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim() || null;
  } finally {
    clearTimeout(timeout);
  }
}

export const ingestDocument = async (req, res) => {
  try {
    const doc = await RagDocument.create({ ...req.body, title: req.body.title || 'Untitled document' });
    res.status(201).json(doc);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const askCommune = async (req, res) => {
  const query = String(req.body.query || '').trim();
  if (!query) return res.status(400).json({ message: 'Query is required' });

  const qTerms = new Set(terms(query));
  const candidates = await RagDocument.find({
    $and: [{ $or: [
      { visibility: 'public' },
      { allowedUsers: req.user._id },
      { visibility: 'organization', organization: req.user.organization },
    ] }],
  }).limit(200);

  const ranked = candidates.map(doc => {
    const docTerms = terms(`${doc.title} ${doc.text}`);
    const overlap = docTerms.filter(term => qTerms.has(term)).length;
    const titleOverlap = terms(doc.title).filter(term => qTerms.has(term)).length;
    return { doc, score: overlap + titleOverlap * 2 };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 5);

  const snippets = ranked.map(({ doc, score }, index) => ({
    sourceId: doc._id,
    title: doc.title,
    sourceType: doc.sourceType,
    excerpt: doc.text.slice(0, 700),
    score,
    citation: index + 1,
  }));

  if (!ranked.length) {
    return res.json({
      answer: 'I could not find sufficient context in accessible Commune knowledge to answer this reliably.',
      citations: [],
      confidence: 'low',
      retrieval: { hits: 0, mode: 'permission-filtered-lexical-baseline-v1' },
      warning: 'No authorized sources matched the question.',
    });
  }

  try {
    const generated = await generateWithGemini(query, snippets);
    if (generated) {
      return res.json({
        answer: generated,
        citations: snippets,
        confidence: ranked[0].score >= 3 ? 'medium' : 'low',
        retrieval: { hits: snippets.length, mode: 'permission-filtered-lexical-baseline-v1' },
        model: process.env.GEMINI_MODEL,
      });
    }
  } catch (error) {
    console.error('Gemini answer generation failed:', error.message);
  }

  res.json({
    answer: `Based on the most relevant accessible source, ${ranked[0].doc.text.slice(0,900)}${ranked[0].doc.text.length > 900 ? '...' : ''}`,
    citations: snippets,
    confidence: ranked[0].score >= 3 ? 'medium' : 'low',
    retrieval: { hits: snippets.length, mode: 'permission-filtered-lexical-baseline-v1' },
    warning: 'Gemini generation unavailable; returning the authorized source excerpt.',
  });
};
