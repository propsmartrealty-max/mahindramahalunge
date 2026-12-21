#!/usr/bin/env node
/**
 * ==============================================================================
 * Gemini API + Cloudflare AI Search + Google SEO Automation Engine
 * Target: Mahindra Rivenza (https://mahindralifespaceshomes.in)
 * ==============================================================================
 */

import fs from "node:fs";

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

async function run() {
  console.log("================================================================================");
  console.log("[Gemini + Cloudflare SEO Automator] Mahindra Rivenza (mahindralifespaceshomes.in)");
  console.log("================================================================================");

  const indexingReport = fs.existsSync(".indexing-report.json")
    ? JSON.parse(fs.readFileSync(".indexing-report.json", "utf8"))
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
  if (GEMINI_API_KEY) {
    const promptPayload = {
      site: "https://mahindralifespaceshomes.in/",
      project: "Mahindra Rivenza (Baner Annex, Mahalunge, Pune)",
      indexingMetrics: indexingReport?.metrics || {},
      aiSearch: aiSearchStats
        ? {
            completed: aiSearchStats.completed,
            error: aiSearchStats.error,
            vectors: aiSearchStats.engine?.vectorize?.vectorsCount,
          }
        : null,
    };

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Analyze this SEO & Cloudflare AI Search telemetry for Mahindra Rivenza Mahalunge and return a concise JSON object with keys: "healthStatus", "topPriorityActions" (array of 3 strings), and "targetKeywordClusters" (array of 5 strings).\n\n${JSON.stringify(promptPayload)}`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        },
      );
      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        geminiInsights = raw ? JSON.parse(raw) : null;
        console.log("[Gemini API] ✓ Generated SEO & AI Overview telemetry insights.");
      } else {
        console.warn(`[Gemini API] HTTP ${res.status}`);
      }
    } catch (err) {
      console.warn(`[Gemini API] Notice: ${err.message}`);
    }
  } else {
    console.log(
      "[Gemini API] GEMINI_API_KEY not configured — skipping live LLM synthesis (set GEMINI_API_KEY in .env or GitHub Secrets).",
    );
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
  };

  fs.writeFileSync(".gemini-seo-report.json", JSON.stringify(report, null, 2));
  console.log("[Gemini + Cloudflare SEO Automator] Report saved to .gemini-seo-report.json");
}

run();
