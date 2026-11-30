import { NextResponse } from "next/server";
import { services } from "../../../components/studio/data";
export const runtime = "nodejs";
const limits = new Map<string, { count: number; until: number }>();
const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });
export async function POST(request: Request) {
  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint)
    return fail(
      "Online enquiry delivery is not configured yet. Please use the email or phone listed on this page.",
      503,
    );
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    origin !== process.env.ENQUIRY_ALLOWED_ORIGIN
  )
    return fail("Invalid request origin.", 403);
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return fail("Message is too large.", 413);
  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return fail("Message is too large.", 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw Error();
  } catch {
    return fail("Invalid enquiry.", 400);
  }
  if (data.company_fax) return fail("Unable to send enquiry.", 400);
  const field = (key: string, max: number) =>
    typeof data[key] === "string"
      ? (data[key] as string).trim().slice(0, max)
      : "";
  const name = field("name", 120),
    business = field("business", 160),
    email = field("email", 254);
  if (!name || !business || !/^\S+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail("Please enter your name, business and a valid email.", 400);
  const allowed = new Set([...services.map((s) => s.slug), "unsure"]);
  const selected = Array.isArray(data.services)
    ? [
        ...new Set(
          data.services.filter(
            (s): s is string => typeof s === "string" && allowed.has(s),
          ),
        ),
      ]
    : [];
  const now = Date.now();
  for (const [k, v] of limits) if (v.until <= now) limits.delete(k);
  const ip = (
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown"
  )
    .split(",")[0]
    .trim();
  const current = limits.get(ip);
  if (current && current.count >= 5)
    return fail("Too many enquiries. Please try again later.", 429);
  if (limits.size >= 10000 && !current)
    return fail("Please try again later.", 429);
  limits.set(ip, {
    count: (current?.count || 0) + 1,
    until: current?.until || now + 600000,
  });
  try {
    const url = new URL(endpoint);
    if (
      url.protocol !== "https:" &&
      !(process.env.NODE_ENV === "development" && url.protocol === "http:")
    )
      throw Error();
    const result = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_TOKEN
          ? { Authorization: "Bearer " + process.env.ENQUIRY_WEBHOOK_TOKEN }
          : {}),
      },
      body: JSON.stringify({
        name,
        business,
        email,
        phone: field("phone", 40),
        website: field("website", 400),
        industry: field("industry", 100),
        services: selected,
        message: field("message", 5000),
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(12000),
      redirect: "error",
      cache: "no-store",
    });
    if (!result.ok) throw Error();
    return NextResponse.json({ ok: true });
  } catch {
    return fail(
      "We couldn’t deliver your enquiry. Please try again or contact us directly by email.",
      502,
    );
  }
}
