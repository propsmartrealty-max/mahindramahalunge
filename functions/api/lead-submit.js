/**
 * Cloudflare Pages Function: /api/lead-submit
 * Enterprise Hardened Lead Mailer Proxy — Google Apps Script Primary
 * Target: propsmartrealty@gmail.com (Mahindra Rivenza, Baner Annex, Pune)
 */

const DEFAULT_TARGET_EMAIL = 'propsmartrealty@gmail.com';
const DEFAULT_GAS_MAILER_URL =
  'https://script.google.com/macros/s/AKfycby2QowIXmEZvgi9BkegCJRPt9HLIOwFTly-MZF3C3f87HHYdd5L6NXUzpMmu4JCsDSwFA/exec';

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
};

function sanitizeStr(val, maxLen = 300) {
  return String(val ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizePayload(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    const cleanKey = sanitizeStr(k, 64);
    if (!cleanKey) continue;
    if (v === undefined || v === null) continue;
    out[cleanKey] = sanitizeStr(v, 500);
  }
  return out;
}

function formatLeadText(payload) {
  const skip = new Set(['_subject', '_template', '_captcha', '_replyto', '_honey', 'secret']);
  return Object.entries(payload)
    .filter(([k, v]) => !skip.has(k) && String(v).trim() !== '')
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join('\n');
}

async function parseRequestPayload(request) {
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
    const fd = await request.formData();
    const obj = {};
    for (const [k, v] of fd.entries()) {
      if (typeof v === 'string') obj[k] = v;
    }
    return obj;
  }
  return await request.json();
}

async function postToGas({ gasUrl, gasPayload, timeoutMs = 6500 }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await Promise.race([
      fetch(gasUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
          Accept: 'application/json',
        },
        body: JSON.stringify(gasPayload),
        redirect: 'follow',
        signal: controller.signal,
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('GAS timeout')), timeoutMs)),
    ]);

    const text = await res.text().catch(() => '');
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }

    if (res.ok && data.success !== false) {
      return {
        ok: true,
        provider: data.provider || 'google-apps-script',
        deduplicated: Boolean(data.deduplicated),
      };
    }
    return { ok: false, status: res.status };
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'GET' && url.searchParams.get('health') === '1') {
    const gasUrl = (env && (env.GAS_MAILER_URL || env.LEAD_WEBHOOK_URL)) || DEFAULT_GAS_MAILER_URL;
    return new Response(
      JSON.stringify({
        ok: true,
        service: 'mahindra-rivenza-lead-mailer',
        primaryProvider: 'google-apps-script',
        gasConfigured: Boolean(gasUrl),
        resendConfigured: Boolean(env && env.RESEND_API_KEY),
        web3formsConfigured: Boolean(env && env.WEB3FORMS_ACCESS_KEY),
      }),
      { status: 200, headers: CORS_HEADERS },
    );
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > 8192) {
    return new Response(JSON.stringify({ success: false, error: 'Payload too large' }), {
      status: 413,
      headers: CORS_HEADERS,
    });
  }

  let rawPayload = {};
  try {
    rawPayload = await parseRequestPayload(request);
  } catch {
    return new Response(JSON.stringify({ success: false, error: 'Invalid request payload' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const payload = sanitizePayload(rawPayload);

  // Honeypot anti-spam check
  if (payload._honey) {
    return new Response(
      JSON.stringify({ success: true, provider: 'filtered', deduplicated: true }),
      { status: 200, headers: CORS_HEADERS },
    );
  }

  const leadName = payload.Name || payload.name || '';
  const leadPhone = payload.Phone || payload.phone || '';
  if (!leadName && !leadPhone) {
    return new Response(JSON.stringify({ success: false, error: 'Name or Phone is required' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const targetEmail = (env && env.FORMSUBMIT_EMAIL) || DEFAULT_TARGET_EMAIL;
  const subject =
    payload._subject ||
    `New Lead: Mahindra Rivenza - ${leadName || 'Enquiry'} (${payload.Configuration || payload.config || 'General'})`;
  const replyTo =
    payload._replyto || (payload.Email && payload.Email !== 'Not Provided' ? payload.Email : undefined);

  // Enrich with Cloudflare Edge Geo metadata (non-PII city/country)
  const cf = request.cf || {};
  const enrichedPayload = {
    ...payload,
    EdgeLocation: cf.city && cf.country ? `${cf.city}, ${cf.country}` : cf.country || 'Unknown',
  };

  // 1. Primary: Hardened Google Apps Script Mailer (with 1 automatic retry on transient failure)
  const gasUrl = (env && (env.GAS_MAILER_URL || env.LEAD_WEBHOOK_URL)) || DEFAULT_GAS_MAILER_URL;
  if (gasUrl) {
    const gasPayload = {
      targetEmail,
      subject,
      ...enrichedPayload,
    };
    const gasSecret = env && (env.GAS_MAILER_SECRET || env.LEAD_WEBHOOK_SECRET);
    if (gasSecret) {
      gasPayload.secret = gasSecret;
    }

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const gasRes = await postToGas({ gasUrl, gasPayload, timeoutMs: 6500 });
        if (gasRes.ok) {
          return new Response(
            JSON.stringify({
              success: true,
              provider: gasRes.provider,
              deduplicated: gasRes.deduplicated,
            }),
            { status: 200, headers: CORS_HEADERS },
          );
        }
      } catch {
        // Retry once on transient timeout/network error
      }
    }
  }

  // 2. Secondary: Resend Transactional Email API (if RESEND_API_KEY is bound)
  if (env && env.RESEND_API_KEY) {
    try {
      const resendBody = {
        from: env.RESEND_FROM || 'Mahindra Rivenza Leads <onboarding@resend.dev>',
        to: [targetEmail],
        subject,
        text: formatLeadText(enrichedPayload),
      };
      if (replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) {
        resendBody.reply_to = replyTo;
      }
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendBody),
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return new Response(
          JSON.stringify({ success: true, provider: 'resend', id: data.id || null }),
          { status: 200, headers: CORS_HEADERS },
        );
      }
    } catch {
      // Fall through to Web3Forms / FormSubmit
    }
  }

  // 3. Tertiary: Web3Forms API (if WEB3FORMS_ACCESS_KEY is bound)
  if (env && env.WEB3FORMS_ACCESS_KEY) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: 'Mahindra Rivenza Website',
          ...enrichedPayload,
        }),
        signal: AbortSignal.timeout(7000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return new Response(
          JSON.stringify({ success: true, provider: 'web3forms' }),
          { status: 200, headers: CORS_HEADERS },
        );
      }
    } catch {
      // Fall through to FormSubmit
    }
  }

  // 4. Final Fallback: FormSubmit AJAX (hard 5s race timeout)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const upstream = await Promise.race([
      fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: 'https://mahindralifespaceshomes.in/',
          Origin: 'https://mahindralifespaceshomes.in',
        },
        body: JSON.stringify(enrichedPayload),
        signal: controller.signal,
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('FormSubmit timeout (5s)')), 5000)),
    ]);
    clearTimeout(timer);

    const result = await Promise.race([
      upstream.json().catch(() => ({})),
      new Promise((resolve) => setTimeout(() => resolve({}), 1500)),
    ]);
    if (upstream.ok && (result.success === true || result.success === 'true')) {
      return new Response(
        JSON.stringify({ success: true, provider: 'formsubmit', message: result.message || 'Sent' }),
        { status: 200, headers: CORS_HEADERS },
      );
    }

    return new Response(
      JSON.stringify({
        success: false,
        provider: 'formsubmit',
        upstreamStatus: upstream.status,
        fallbackClientRequired: true,
        message: result.message || `Upstream HTTP ${upstream.status}`,
      }),
      { status: 502, headers: CORS_HEADERS },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: false,
        provider: 'formsubmit',
        fallbackClientRequired: true,
        message: err?.message || 'Upstream timeout',
      }),
      { status: 502, headers: CORS_HEADERS },
    );
  }
}
