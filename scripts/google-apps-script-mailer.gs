/**
 * ==============================================================================
 * Hardened Google Apps Script Lead Mailer — Mahindra Rivenza
 * Deploy as Web App (Execute as: Me [propsmartrealty@gmail.com], Who has access: Anyone)
 * Bind the resulting /exec URL to Cloudflare Pages env var: GAS_MAILER_URL (or LEAD_WEBHOOK_URL)
 * Optionally bind GAS_MAILER_SECRET to match WEBHOOK_SECRET below.
 * ==============================================================================
 */

const CONFIG = {
  RECIPIENT_EMAIL: "propsmartrealty@gmail.com",
  WEBHOOK_SECRET: "", // Optional: set a shared secret and match GAS_MAILER_SECRET in Cloudflare Pages
  LOG_TO_SHEET: false, // Set true to also append leads to the bound Google Sheet
  SHEET_NAME: "Mahindra_Rivenza_Leads",
  DEDUPE_TTL_SECONDS: 60,
};

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "mahindra-rivenza-gas-mailer",
    recipient: CONFIG.RECIPIENT_EMAIL,
  });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);

    if (CONFIG.WEBHOOK_SECRET && data.secret !== CONFIG.WEBHOOK_SECRET) {
      return jsonResponse({ success: false, error: "Unauthorized" });
    }

    const name = String(data.Name || data.name || "Enquiry").trim().slice(0, 120);
    const phone = String(data.Phone || data.phone || "Not Provided").trim().slice(0, 40);
    const email = String(data.Email || data.email || "Not Provided").trim().slice(0, 120);
    const config = String(data.Configuration || data.config || "General").trim().slice(0, 80);
    const subject = String(
      data._subject || data.subject || `New Lead: Mahindra Rivenza - ${name} (${config})`
    )
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 200);

    // Prevent accidental double-submits within 60 seconds
    const cache = CacheService.getScriptCache();
    const dedupeKey = Utilities.base64EncodeWebSafe(`${phone}|${config}|${name}`).slice(0, 64);
    if (cache.get(dedupeKey)) {
      return jsonResponse({ success: true, provider: "google-apps-script", deduplicated: true });
    }
    cache.put(dedupeKey, "1", CONFIG.DEDUPE_TTL_SECONDS);

    const skipKeys = new Set(["secret", "_subject", "_template", "_captcha", "_replyto", "targetEmail", "subject"]);
    const rows = Object.entries(data)
      .filter(([k, v]) => !skipKeys.has(k) && v !== undefined && v !== null && String(v).trim() !== "")
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${escapeHtml(v)}</td></tr>`
      )
      .join("");

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;">
        <h2 style="color:#111827;margin-bottom:12px;">${escapeHtml(subject)}</h2>
        <table style="border-collapse:collapse;width:100%;font-size:14px;">
          ${rows}
        </table>
        <p style="color:#6b7280;font-size:12px;margin-top:16px;">
          Delivered via Mahindra Rivenza Hardened Google Apps Script Mailer
        </p>
      </div>
    `;

    const plainBody = Object.entries(data)
      .filter(([k, v]) => !skipKeys.has(k) && v !== undefined && v !== null && String(v).trim() !== "")
      .map(([k, v]) => `${k}: ${String(v)}`)
      .join("\n");

    const mailOptions = {
      to: CONFIG.RECIPIENT_EMAIL,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: "Mahindra Rivenza Lead Desk",
    };

    const replyCandidate = data._replyto || email;
    if (isValidEmail(replyCandidate)) {
      mailOptions.replyTo = String(replyCandidate).trim();
    }

    MailApp.sendEmail(mailOptions);

    if (CONFIG.LOG_TO_SHEET) {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      if (ss) {
        let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
        if (!sheet) {
          sheet = ss.insertSheet(CONFIG.SHEET_NAME);
          sheet.appendRow(["Timestamp", "Name", "Phone", "Email", "Configuration", "Project", "LandingPage", "Campaign"]);
        }
        sheet.appendRow([
          new Date().toISOString(),
          name,
          phone,
          email,
          config,
          data.Project || "Mahindra Rivenza",
          data.LandingPage || "",
          data.Campaign || "",
        ]);
      }
    }

    return jsonResponse({ success: true, provider: "google-apps-script" });
  } catch (err) {
    return jsonResponse({ success: false, error: err && err.message ? err.message : "GAS error" });
  }
}
