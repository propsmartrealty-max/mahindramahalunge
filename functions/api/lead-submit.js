/**
 * Cloudflare Pages Function: /api/lead-submit
 * Multi-provider Lead Email Delivery for Mahindra Rivenza
 * Primary: Resend / Web3Forms / Webhook (when env secrets configured)
 * Fallback: FormSubmit AJAX with timeout + client-IP fallback signal on 429
 */

const DEFAULT_TARGET_EMAIL = 'propsmartrealty@gmail.com';

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
};

function formatLeadText(payload) {
  const skip = new Set(['_subject', '_template', '_captcha', '_replyto']);
  return Object.entries(payload)
    .filter(([k, v]) => !skip.has(k) && v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join('\n');
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  let payload = {};
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ success: false, error: 'Invalid JSON payload' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const targetEmail = (env && env.FORMSUBMIT_EMAIL) || DEFAULT_TARGET_EMAIL;
  const subject =
    payload._subject ||
    `New Lead: Mahindra Rivenza - ${payload.Name || payload.name || 'Enquiry'} (${payload.Configuration || payload.config || 'General'})`;
  const replyTo = payload._replyto || (payload.Email && payload.Email !== 'Not Provided' ? payload.Email : undefined);

  // 1. Primary: Resend Transactional Email API (if RESEND_API_KEY is bound)
  if (env && env.RESEND_API_KEY) {
    try {
      const resendBody = {
        from: env.RESEND_FROM || 'Mahindra Rivenza Leads <onboarding@resend.dev>',
        to: [targetEmail],
        subject,
        text: formatLeadText(payload),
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
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return new Response(
          JSON.stringify({ success: true, provider: 'resend', id: data.id || null }),
          { status: 200, headers: CORS_HEADERS },
        );
      }
    } catch {
      // Fall through to next provider
    }
  }

  // 2. Secondary: Web3Forms API (if WEB3FORMS_ACCESS_KEY is bound)
  if (env && env.WEB3FORMS_ACCESS_KEY) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: 'Mahindra Rivenza Website',
          ...payload,
        }),
        signal: AbortSignal.timeout(8000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return new Response(
          JSON.stringify({ success: true, provider: 'web3forms' }),
          { status: 200, headers: CORS_HEADERS },
        );
      }
    } catch {
      // Fall through to next provider
    }
  }

  // 3. Optional Webhook / Google Apps Script Relay (if LEAD_WEBHOOK_URL is bound)
  if (env && env.LEAD_WEBHOOK_URL) {
    try {
      const res = await fetch(env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetEmail, subject, ...payload }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        return new Response(
          JSON.stringify({ success: true, provider: 'webhook' }),
          { status: 200, headers: CORS_HEADERS },
        );
      }
    } catch {
      // Fall through to FormSubmit
    }
  }

  // 4. Fallback: FormSubmit AJAX (hard 5s race timeout; signals client fallback on 429/timeout)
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
        body: JSON.stringify(payload),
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
      { status: 504, headers: CORS_HEADERS },
    );
  }
}
