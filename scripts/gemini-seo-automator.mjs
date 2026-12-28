#!/usr/bin/env node
/**
 * ==============================================================================
 * Enterprise Gemini API + Cloudflare AI Search + Google SEO Automator
 * Target: Mahindra Rivenza / Mahindra Riveza (https://mahindralifespaceshomes.in)
 * ==============================================================================
 */

import fs from "node:fs";
import path from "node:path";

// Load .env if present
if (fs.existsSync(".env")) {
  const envContent = fs.readFileSync(".env", "utf-8");
  for (const line of envContent.split("\n")) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = (match[2] || "").trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash-lite",
  "gemini-3-flash-preview",
];
const CF_ACCOUNT_ID =
  process.env.CLOUDFLARE_ACCOUNT_ID || "ec31d286a6821243962cfe65678a673e";
const CF_EMAIL = process.env.CLOUDFLARE_EMAIL || "";
const CF_KEY = process.env.CLOUDFLARE_API_KEY || "";
const CF_TOKEN = process.env.CLOUDFLARE_API_TOKEN || "";

function getCloudflareHeaders() {
  if (CF_TOKEN) {
    return {
      Authorization: `Bearer ${CF_TOKEN}`,
      "Content-Type": "application/json",
    };
  }
  if (CF_EMAIL && CF_KEY) {
    return {
      "X-Auth-Email": CF_EMAIL,
      "X-Auth-Key": CF_KEY,
      "Content-Type": "application/json",
    };
  }
  return null;
}

function buildHtmlDashboard(report) {
  const ai = report.cloudflareAiSearch || {};
  const idx = report.indexingMetrics || {};
  const g = report.geminiInsights || {};
  const actions = (g.topPriorityActions || [])
    .map((a) => `<li>${String(a).replace(/</g, "&lt;")}</li>`)
    .join("");
  const clusters = (g.targetKeywordClusters || [])
    .map((k) => `<span class="tag">${String(k).replace(/</g, "&lt;")}</span>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Gemini + Cloudflare Enterprise SEO Dashboard — Mahindra Rivenza</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0c1017; color: #f5f5f4; margin: 0; padding: 32px; }
    .wrap { max-width: 960px; margin: 0 auto; }
    h1 { color: #d4af66; font-size: 24px; margin-bottom: 6px; }
    .sub { color: #a8a29e; font-size: 13px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .card { background: #141a24; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #a8a29e; }
    .val { font-size: 26px; font-weight: 700; margin-top: 6px; color: #34d399; }
    .tag { display: inline-block; padding: 4px 10px; margin: 4px 6px 4px 0; border-radius: 999px; background: rgba(212,175,102,0.12); border: 1px solid rgba(212,175,102,0.35); color: #f3d58d; font-size: 12px; }
    ul { line-height: 1.7; color: #d6d3d1; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Mahindra Rivenza / Riveza — Gemini + Cloudflare Enterprise SEO Telemetry</h1>
    <div class="sub">Generated: ${report.executedAt} • Canonical Origin: ${report.site}</div>
    <div class="grid">
      <div class="card"><div class="label">Canonical URLs</div><div class="val">${idx.totalCanonicalUrls ?? 0}</div></div>
      <div class="card"><div class="label">AI Search Indexed</div><div class="val">${ai.completed ?? 0}</div></div>
      <div class="card"><div class="label">AI Search Errors</div><div class="val">${ai.error ?? 0}</div></div>
      <div class="card"><div class="label">Vector Dimensions</div><div class="val">${ai.vectors ?? 0}</div></div>
    </div>
    <div class="card" style="margin-bottom:16px;">
      <div class="label">Gemini API Synthesis Status</div>
      <p style="margin:8px 0 0;color:#e7e5e4;">${g.healthStatus ? String(g.healthStatus).replace(/</g, "&lt;") : "Ready — bind GEMINI_API_KEY in GitHub Secrets / .env to populate live LLM synthesis."}</p>
      ${actions ? `<ul>${actions}</ul>` : ""}
      ${clusters ? `<div>${clusters}</div>` : ""}
    </div>
  </div>
</body>
</html>`;
}

async function run() {
  console.log("================================================================================");
  console.log("[Gemini + Cloudflare SEO Automator] Mahindra Rivenza / Riveza (mahindralifespaceshomes.in)");
  console.log("================================================================================");

  const indexingReport = fs.existsSync(".indexing-report.json")
    ? JSON.parse(fs.readFileSync(".indexing-report.json", "utf-8"))
    : null;

  let aiSearchStats = null;
  const cfHeaders = getCloudflareHeaders();
  if (cfHeaders) {
    try {
      const statsRes = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai-search/namespaces/default/instances/mahindra-rivenza-ai-search/stats`,
        { headers: cfHeaders },
      );
      if (statsRes.ok) {
        const statsJson = await statsRes.json();
        aiSearchStats = statsJson.result || null;
        console.log(
          `[Cloudflare AI Search] Completed: ${aiSearchStats?.completed ?? 0} | Errors: ${aiSearchStats?.error ?? 0} | Vectors: ${aiSearchStats?.engine?.vectorize?.vectorsCount ?? 0}`,
        );
      }
    } catch (err) {
      console.warn(`[Cloudflare AI Search] Notice: ${err.message}`);
    }
  } else {
    console.log("[Cloudflare AI Search] Credentials not set — skipping stats fetch.");
  }

  let geminiInsights = null;
  let webSearchProbe = null;
  if (GEMINI_API_KEY) {
    const promptPayload = {
      site: "https://mahindralifespaceshomes.in/",
      project: "Mahindra Rivenza / Mahindra Riveza (Baner Annex, Mahalunge, Pune)",
      maharera: ["PR1261012602102", "PM1261012602103"],
      indexingMetrics: indexingReport?.metrics || {},
      aiSearch: aiSearchStats
        ? {
            completed: aiSearchStats.completed,
            error: aiSearchStats.error,
            vectors: aiSearchStats.engine?.vectorize?.vectorsCount,
          }
        : null,
    };

    for (const model of GEMINI_MODELS) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    {
                      text: `Analyze this SEO & Cloudflare AI Search telemetry for Mahindra Rivenza / Mahindra Riveza (Baner Annex, Mahalunge, Pune) and return a concise JSON object with keys: "healthStatus", "topPriorityActions" (array of 3 strings), and "targetKeywordClusters" (array of 5 strings).\n\n${JSON.stringify(promptPayload)}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.2,
                responseMimeType: "application/json",
              },
            }),
            signal: AbortSignal.timeout(10000),
          },
        );
        if (res.ok) {
          const data = await res.json();
          const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
          geminiInsights = raw ? JSON.parse(raw) : null;
          console.log(`[Gemini API] ✓ Generated SEO & AI Overview telemetry insights (${model}).`);
          break;
        }
        console.warn(`[Gemini API] ${model} HTTP ${res.status} — trying next fallback`);
      } catch (err) {
        console.warn(`[Gemini API] ${model} notice: ${err.message}`);
      }
    }

    // Probe Google Search Grounding availability for live SERP visibility monitoring
    try {
      const wsRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODELS[0]}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: "Verify Mahindra Rivenza Baner Annex Pune MahaRERA numbers and official website.",
                  },
                ],
              },
            ],
            tools: [{ google_search: {} }],
          }),
          signal: AbortSignal.timeout(10000),
        },
      );
      if (wsRes.ok) {
        const wsJson = await wsRes.json();
        const gm = wsJson?.candidates?.[0]?.groundingMetadata || null;
        webSearchProbe = {
          status: "ACTIVE",
          httpStatus: wsRes.status,
          webSearchQueries: gm?.webSearchQueries || [],
          citationsCount: Array.isArray(gm?.groundingChunks) ? gm.groundingChunks.length : 0,
        };
        console.log(`[Gemini Web Search] ✓ Google Search Grounding ACTIVE (${webSearchProbe.citationsCount} citations).`);
      } else {
        webSearchProbe = {
          status: wsRes.status === 429 ? "QUOTA_EXCEEDED_FALLBACK_ACTIVE" : `HTTP_${wsRes.status}_FALLBACK_ACTIVE`,
          httpStatus: wsRes.status,
        };
        console.log(`[Gemini Web Search] Notice: HTTP ${wsRes.status} — site RAG fallback active.`);
      }
    } catch (err) {
      webSearchProbe = { status: "TIMEOUT_FALLBACK_ACTIVE", message: err.message };
    }
  } else {
    console.log(
      "[Gemini API] GEMINI_API_KEY not configured — skipping live LLM synthesis (set GEMINI_API_KEY in .env or GitHub Secrets).",
    );
  }

  let openaiWebSearchProbe = null;
  if (OPENAI_API_KEY) {
    try {
      const oaiRes = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          tools: [{ type: "web_search" }],
          input: "Verify Mahindra Rivenza Baner Annex Pune MahaRERA numbers.",
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (oaiRes.ok) {
        const oaiJson = await oaiRes.json();
        openaiWebSearchProbe = { status: "ACTIVE", httpStatus: oaiRes.status, hasText: Boolean(oaiJson?.output_text) };
        console.log("[OpenAI Web Search] ✓ Responses API web_search ACTIVE.");
      } else {
        openaiWebSearchProbe = {
          status: oaiRes.status === 429 ? "INSUFFICIENT_CREDITS" : `HTTP_${oaiRes.status}`,
          httpStatus: oaiRes.status,
        };
        console.log(`[OpenAI Web Search] Notice: HTTP ${oaiRes.status} (add billing credits on platform.openai.com to activate).`);
      }
    } catch (err) {
      openaiWebSearchProbe = { status: "ERROR", message: err.message };
    }
  }

  const report = {
    executedAt: new Date().toISOString(),
    site: "https://mahindralifespaceshomes.in/",
    indexingMetrics: indexingReport?.metrics || null,
    cloudflareAiSearch: aiSearchStats
      ? {
          completed: aiSearchStats.completed,
          error: aiSearchStats.error,
          vectors: aiSearchStats.engine?.vectorize?.vectorsCount || 0,
        }
      : null,
    geminiInsights,
    webSearchProbe,
    openaiWebSearchProbe,
  };

  fs.writeFileSync(".gemini-seo-report.json", JSON.stringify(report, null, 2));
  if (fs.existsSync("dist")) {
    fs.writeFileSync(
      path.join("dist", "gemini-seo-report.html"),
      buildHtmlDashboard(report),
    );
    console.log("[Gemini + Cloudflare SEO Automator] Visual dashboard saved to dist/gemini-seo-report.html");
  }
  console.log("[Gemini + Cloudflare SEO Automator] Report saved to .gemini-seo-report.json");
}

run();
