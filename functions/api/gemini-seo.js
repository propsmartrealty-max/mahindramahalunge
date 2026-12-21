/**
 * Cloudflare Pages Function: /api/gemini-seo
 * Bridges Cloudflare AI Search (mahindra-rivenza-ai-search) with Google Gemini API
 * for grounded Mahindra Rivenza & Mahindra Lifespaces Pune answers.
 */

const AI_SEARCH_URL =
  'https://20ecaf3b-d761-4b63-978c-02192352be9d.search.ai.cloudflare.com/search';

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Edge-SEO-Engine': 'Cloudflare-Enterprise-Rivenza-v6.0',
};

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  let query = '';
  if (request.method === 'GET') {
    query = new URL(request.url).searchParams.get('q') || '';
  } else if (request.method === 'POST') {
    const body = await request.json().catch(() => ({}));
    query = typeof body.query === 'string' ? body.query : '';
  } else {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  query = query.trim().slice(0, 300);
  if (!query) {
    return new Response(
      JSON.stringify({
        ok: true,
        service: 'mahindra-rivenza-gemini-cloudflare-ai-search',
        geminiConfigured: Boolean(env && env.GEMINI_API_KEY),
        usage: 'POST { "query": "Mahindra Rivenza Phase 1 price" }',
      }),
      { status: 200, headers: CORS_HEADERS },
    );
  }

  // 1. Retrieve grounded chunks from Cloudflare AI Search
  let chunks = [];
  try {
    const searchRes = await fetch(AI_SEARCH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, max_num_results: 5 }),
      signal: AbortSignal.timeout(6000),
    });
    if (searchRes.ok) {
      const searchJson = await searchRes.json();
      chunks = searchJson?.result?.chunks || [];
    }
  } catch {
    chunks = [];
  }

  // 2. Optionally synthesize concise answer via Google Gemini API when GEMINI_API_KEY is bound
  let geminiAnswer = null;
  const geminiKey = env && env.GEMINI_API_KEY;
  if (geminiKey && chunks.length > 0) {
    const contextText = chunks
      .slice(0, 4)
      .map((c, idx) => `[${idx + 1}] (${c.item?.key || 'https://mahindralifespaceshomes.in/'})\n${String(c.text || '').slice(0, 700)}`)
      .join('\n\n');

    try {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text:
                      `Answer concisely and accurately for a Mahindra Rivenza (Baner Annex, Mahalunge, Pune) homebuyer using ONLY the verified context below. Cite exact MahaRERA numbers or prices if present.\n\nQuestion: ${query}\n\nVerified Context:\n${contextText}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.2, maxOutputTokens: 350 },
          }),
          signal: AbortSignal.timeout(7000),
        },
      );
      if (geminiRes.ok) {
        const geminiJson = await geminiRes.json();
        geminiAnswer =
          geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
      }
    } catch {
      geminiAnswer = null;
    }
  }

  return new Response(
    JSON.stringify({
      ok: true,
      query,
      geminiConfigured: Boolean(geminiKey),
      answer: geminiAnswer,
      chunks: chunks.slice(0, 4),
    }),
    { status: 200, headers: CORS_HEADERS },
  );
}
