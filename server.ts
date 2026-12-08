import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/contact', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ delivered: false, message: 'Please provide a valid name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 180) {
      res.status(400).json({ delivered: false, message: 'Please provide a valid email address.' });
      return;
    }

    if (subject.length < 3 || subject.length > 180) {
      res.status(400).json({ delivered: false, message: 'Please provide a valid subject.' });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({
        delivered: false,
        message: 'Please write a message between 10 and 4000 characters.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendKey && contactToEmail) {
      try {
        const upstream = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL || 'COGNEXIS Portfolio <onboarding@resend.dev>',
            to: [contactToEmail],
            reply_to: email,
            subject: `[COGNEXIS] ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
          }),
        });

        if (!upstream.ok) {
          res.status(502).json({
            delivered: false,
            configured: true,
            message: 'Email provider rejected the delivery request. Please use direct email below.',
          });
          return;
        }

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch {
        res.status(502).json({
          delivered: false,
          configured: true,
          message: 'Failed to reach email provider. Please use direct email below.',
        });
        return;
      }
    }

    if (webhookUrl) {
      try {
        const upstream = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!upstream.ok) {
          res.status(502).json({
            delivered: false,
            configured: true,
            message: 'Contact webhook returned an error. Please use direct email below.',
          });
          return;
        }

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch {
        res.status(502).json({
          delivered: false,
          configured: true,
          message: 'Failed to reach contact webhook. Please use direct email below.',
        });
        return;
      }
    }

    res.status(503).json({
      delivered: false,
      configured: false,
      message:
        'Your form inputs are valid, but no email delivery service (RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL) is configured on this server yet.',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`COGNEXIS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
