import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Kept in sync with the pills in app/contact/page.tsx.
const SUBJECTS: Record<string, string> = {
  services: "Consulting / Engineering Services",
  healthcare: "Healthcare AI / Pilot Partnership",
  careers: "Careers / Internship",
  partnership: "Partnership / Collaboration",
  general: "General Inquiry",
};

const LIMITS = {
  fullName: 100,
  email: 200,
  phone: 40,
  organization: 200,
  message: 5000,
};

// Deliberately simple: one shape check, not a full RFC 5322 parser.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// HubSpot "Submit data to a form (unauthenticated)", Forms API v3.
// api.hsforms.com is the documented host and serves US-hosted accounts.
const HUBSPOT_SUBMIT_URL =
  "https://api.hsforms.com/submissions/v3/integration/submit";

const DEFAULT_PAGE_URI = "https://www.nasken.ai/contact";

// Public identifiers of the HubSpot account and form (not secrets).
// HUBSPOT_PORTAL_ID and HUBSPOT_FORM_GUID can override them, e.g. to test
// against another form.
const DEFAULT_HUBSPOT_PORTAL_ID = "248251415";
const DEFAULT_HUBSPOT_FORM_GUID = "98bb235f-8a1f-4c4a-826d-44a26c7f7d07";

/**
 * Per-IP rate limiting, held in module memory.
 *
 * This is best-effort by design: serverless instances are per-region and
 * recycled, so a determined attacker can get more than RATE_MAX through by
 * hitting cold instances. It exists to stop casual form spam without a
 * captcha, not to be a security boundary.
 */
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    // Opportunistic sweep so the map cannot grow without bound.
    if (hits.size > 5000) {
      for (const [key, value] of hits) {
        if (now > value.resetAt) hits.delete(key);
      }
    }
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_MAX;
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// The page the form was submitted from, taken from the Referer header.
// Only nasken.ai pages are passed on; anything else uses the default.
function pageUri(req: Request): string {
  const referer = req.headers.get("referer");
  if (!referer) return DEFAULT_PAGE_URI;
  try {
    const url = new URL(referer);
    const ok =
      (url.protocol === "https:" || url.protocol === "http:") &&
      (url.hostname === "nasken.ai" || url.hostname.endsWith(".nasken.ai"));
    return ok ? url.toString() : DEFAULT_PAGE_URI;
  } catch {
    return DEFAULT_PAGE_URI;
  }
}

// Split at the first space; a single word goes in firstname only.
function splitName(fullName: string): { first: string; last: string } {
  const i = fullName.indexOf(" ");
  if (i === -1) return { first: fullName, last: "" };
  return { first: fullName.slice(0, i), last: fullName.slice(i + 1).trim() };
}

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;

  // Honeypot: a real browser never fills this, it is visually hidden and
  // aria-hidden. Report success so a bot has no signal to tune against.
  if (str(body.website) !== "") {
    return NextResponse.json({ ok: true });
  }

  const subject = str(body.subject);
  const fullName = str(body.fullName);
  const email = str(body.email);
  const phone = str(body.phone);
  const organization = str(body.organization);
  const message = str(body.message);

  const errors: string[] = [];
  if (!SUBJECTS[subject]) errors.push("A valid subject is required.");
  if (!fullName) errors.push("Full name is required.");
  if (!email) errors.push("Email is required.");
  else if (!EMAIL_RE.test(email)) errors.push("Email format is invalid.");
  if (!message) errors.push("Message is required.");

  if (fullName.length > LIMITS.fullName) errors.push("Full name is too long.");
  if (email.length > LIMITS.email) errors.push("Email is too long.");
  if (phone.length > LIMITS.phone) errors.push("Phone number is too long.");
  if (organization.length > LIMITS.organization)
    errors.push("Organisation is too long.");
  if (message.length > LIMITS.message) errors.push("Message is too long.");

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: "Too many messages from this address. Please try again later." },
      { status: 429 }
    );
  }

  const portalId = process.env.HUBSPOT_PORTAL_ID || DEFAULT_HUBSPOT_PORTAL_ID;
  const formGuid = process.env.HUBSPOT_FORM_GUID || DEFAULT_HUBSPOT_FORM_GUID;

  if (!portalId || !formGuid) {
    console.error(
      "Contact form is not configured: no HubSpot portal ID or form GUID."
    );
    return NextResponse.json(
      { error: "The contact form is not configured right now." },
      { status: 500 }
    );
  }

  const { first, last } = splitName(fullName);
  const contactField = (name: string, value: string) => ({
    objectTypeId: "0-1",
    name,
    value,
  });

  const fields = [
    contactField("email", email),
    contactField("firstname", first),
    contactField("lastname", last),
    ...(phone ? [contactField("phone", phone)] : []),
    ...(organization ? [contactField("company", organization)] : []),
    contactField("message", `[${SUBJECTS[subject]}] ${message}`),
  ];

  // No hutk: the site sets no cookies, so there is no tracking token to send.
  const submission = {
    fields,
    context: { pageUri: pageUri(req), pageName: "Contact" },
  };

  try {
    const res = await fetch(
      `${HUBSPOT_SUBMIT_URL}/${encodeURIComponent(portalId)}/${encodeURIComponent(formGuid)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      }
    );

    if (!res.ok) {
      const detail = await res.text();
      console.error(`HubSpot rejected the submission (${res.status}): ${detail}`);
      return NextResponse.json(
        { error: "We could not send your message." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("HubSpot request failed:", err);
    return NextResponse.json(
      { error: "We could not send your message." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
