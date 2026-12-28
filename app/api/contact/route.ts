import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_MESSAGE_LEN = 4000;

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const ipBuckets = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to keep memory bounded
  if (ipBuckets.size > 500) {
    ipBuckets.forEach((timestamps, key) => {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, recent);
    });
  }

  const timestamps = (ipBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipBuckets.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  return false;
}

function stripHeaderInjection(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Ukuran permintaan terlalu besar." },
          { status: 413 }
        );
      }
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Silakan coba lagi beberapa saat." },
        { status: 429 }
      );
    }

    const rawBody = await req.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Ukuran permintaan terlalu besar." },
        { status: 413 }
      );
    }

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Format data tidak valid." },
        { status: 400 }
      );
    }

    if (!payload || typeof payload !== "object") {
      return NextResponse.json(
        { error: "Format data tidak valid." },
        { status: 400 }
      );
    }

    const body = payload as Record<string, unknown>;

    // Honeypot: jika field tersembunyi terisi, balas 200 tanpa mengirim email
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    if (
      typeof body.name !== "string" ||
      typeof body.email !== "string" ||
      typeof body.message !== "string"
    ) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const cleanName = stripHeaderInjection(body.name);
    const cleanEmail = stripHeaderInjection(body.email).toLowerCase();
    const cleanMessage = body.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    if (cleanName.length < 2 || cleanName.length > MAX_NAME_LEN) {
      return NextResponse.json(
        { error: `Nama harus antara 2 hingga ${MAX_NAME_LEN} karakter.` },
        { status: 400 }
      );
    }

    if (cleanEmail.length > MAX_EMAIL_LEN || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (cleanMessage.length < 5 || cleanMessage.length > MAX_MESSAGE_LEN) {
      return NextResponse.json(
        { error: `Pesan harus antara 5 hingga ${MAX_MESSAGE_LEN} karakter.` },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        { error: "Layanan email belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const safeNameHtml = escapeHtml(cleanName);
    const safeEmailHtml = escapeHtml(cleanEmail);
    const safeMessageHtml = escapeHtml(cleanMessage);
    const replySubject = encodeURIComponent("Re: Pesan dari Portfolio");
    const replyBody = encodeURIComponent(`Halo ${cleanName},\n\n`);

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["najwanpratomo07@gmail.com"],
      replyTo: cleanEmail,
      subject: `[Portfolio] Pesan dari ${cleanName}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #08080D; color: #EDEDF4; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #1a1a2e 0%, #12121A 100%); padding: 32px 32px 24px; border-bottom: 1px solid rgba(212,175,122,0.3);">
            <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.15em; color: #D4AF7A; text-transform: uppercase; font-weight: 600;">Muhammad Najwan Pratomo</p>
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #EDEDF4;">Pesan baru dari Portfolio</h1>
          </div>

          <!-- Body -->
          <div style="padding: 32px;">
            
            <!-- Sender Info -->
            <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-left: 3px solid #D4AF7A; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px;">
              <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.1em; color: #9A9AB0; text-transform: uppercase;">Pengirim</p>
              <p style="margin: 0 0 4px; font-size: 16px; font-weight: 600; color: #EDEDF4;">${safeNameHtml}</p>
              <a href="mailto:${safeEmailHtml}" style="color: #D4AF7A; font-size: 14px; text-decoration: none;">${safeEmailHtml}</a>
            </div>

            <!-- Message -->
            <div style="margin-bottom: 24px;">
              <p style="margin: 0 0 10px; font-size: 11px; letter-spacing: 0.1em; color: #9A9AB0; text-transform: uppercase;">Pesan</p>
              <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 20px; font-size: 15px; line-height: 1.7; color: #EDEDF4; white-space: pre-wrap;">${safeMessageHtml}</div>
            </div>

            <!-- Reply Button -->
            <a href="mailto:${encodeURIComponent(cleanEmail)}?subject=${replySubject}&body=${replyBody}" 
               style="display: inline-block; background: #D4AF7A; color: #08080D; font-weight: 700; font-size: 14px; padding: 12px 28px; border-radius: 100px; text-decoration: none; letter-spacing: 0.02em;">
              Balas Pesan
            </a>
          </div>

          <!-- Footer -->
          <div style="padding: 20px 32px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #9A9AB0;">Dikirim dari form kontak di <strong style="color: #D4AF7A;">najwan-portofolio.vercel.app</strong></p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Gagal mengirim email." }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
