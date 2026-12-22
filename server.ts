import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response, type NextFunction } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_RECIPIENT = 'abaghwytt@gmail.com';
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes

const ipHits = new Map<string, number[]>();
const recentPayloadHashes = new Map<string, number>();

function stripHeaderInjection(value: string): string {
  return value.replace(/[\r\n\0]/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 254) return false;
  return /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,}$/.test(email);
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pruneExpiredMaps(now: number): void {
  for (const [ip, timestamps] of ipHits.entries()) {
    const fresh = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
    if (fresh.length === 0) ipHits.delete(ip);
    else ipHits.set(ip, fresh);
  }
  for (const [hash, ts] of recentPayloadHashes.entries()) {
    if (now - ts >= DUPLICATE_WINDOW_MS) recentPayloadHashes.delete(hash);
  }
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function getContactConfig() {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const fromEmail =
    stripHeaderInjection(process.env.CONTACT_FROM_EMAIL || '') ||
    'Portfolio Contact <onboarding@resend.dev>';
  const toCandidate = stripHeaderInjection(process.env.CONTACT_TO_EMAIL || '');
  const toEmail = isValidEmail(toCandidate) ? toCandidate : DEFAULT_RECIPIENT;
  return { apiKey, fromEmail, toEmail, configured: Boolean(apiKey) };
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Baseline security response headers (preserving iframe preview compatibility)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    const { configured } = getContactConfig();
    res.json({ configured });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const now = Date.now();
    pruneExpiredMaps(now);

    const body = (req.body ?? {}) as Record<string, unknown>;

    // Honeypot anti-spam trap
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true, ignored: true });
      return;
    }

    const name = typeof body.name === 'string' ? stripHeaderInjection(body.name) : '';
    const email = typeof body.email === 'string' ? stripHeaderInjection(body.email) : '';
    const subject = typeof body.subject === 'string' ? stripHeaderInjection(body.subject) : '';
    const message =
      typeof body.message === 'string' ? body.message.replace(/\0/g, '').trim() : '';

    if (!name || name.length > 120) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid full name (up to 120 characters).',
      });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (subject.length > 200) {
      res.status(400).json({
        ok: false,
        error: 'Subject must be 200 characters or fewer.',
      });
      return;
    }

    if (message.length < 3 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        error: 'Message must be between 3 and 4,000 characters.',
      });
      return;
    }

    // Duplicate payload guard
    const payloadHash = crypto
      .createHash('sha256')
      .update(`${email.toLowerCase()}|${subject}|${message}`)
      .digest('hex');

    if (recentPayloadHashes.has(payloadHash)) {
      res.status(429).json({
        ok: false,
        error: 'This exact message was just submitted. Please wait a moment before sending again.',
      });
      return;
    }

    // Per-IP rate limit
    const ip = getClientIp(req);
    const hits = ipHits.get(ip) ?? [];
    if (hits.length >= MAX_REQUESTS_PER_WINDOW) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const { apiKey, fromEmail, toEmail, configured } = getContactConfig();
    if (!configured) {
      res.status(503).json({
        ok: false,
        configured: false,
        error: 'Email delivery is not configured yet.',
      });
      return;
    }

    const finalSubject = subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`;
    const safeHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #071426;">
        <div style="background: #071426; color: #ffffff; padding: 20px 24px; border-radius: 10px 10px 0 0;">
          <h2 style="margin: 0; font-size: 18px;">New Portfolio Contact Message</h2>
        </div>
        <div style="border: 1px solid #D9E2EC; border-top: none; padding: 24px; border-radius: 0 0 10px 10px; background: #ffffff;">
          <p style="margin: 0 0 8px;"><strong>From:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${subject ? `<p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
          <hr style="border: none; border-top: 1px solid #D9E2EC; margin: 16px 0;" />
          <div style="white-space: pre-wrap; line-height: 1.65; color: #1f2937;">${escapeHtml(message)}</div>
        </div>
      </div>
    `;
    const plainText = [
      `New Portfolio Contact Message`,
      `From: ${name}`,
      `Email: ${email}`,
      subject ? `Subject: ${subject}` : '',
      ``,
      message,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: finalSubject,
          html: safeHtml,
          text: plainText,
        }),
      });

      if (!response.ok) {
        const errPayload = await response.text().catch(() => '');
        console.error('Resend API delivery error:', response.status, errPayload.slice(0, 300));
        res.status(502).json({
          ok: false,
          error: 'Could not deliver your message right now. Please try email or WhatsApp directly.',
        });
        return;
      }

      hits.push(now);
      ipHits.set(ip, hits);
      recentPayloadHashes.set(payloadHash, now);

      res.status(200).json({ ok: true, delivered: true });
    } catch (err) {
      console.error('Contact email network error:', err instanceof Error ? err.message : 'unknown');
      res.status(502).json({
        ok: false,
        error: 'Could not reach the email delivery service. Please try again shortly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response, next: NextFunction) => {
        if (req.path.startsWith('/api/')) return next();
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
