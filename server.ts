import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const DEFAULT_CONTACT_EMAIL = 'dhruvitchauhan09@gmail.com';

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

    const contactToEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_EMAIL;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const gmailUser = process.env.GMAIL_USER || contactToEmail;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const resendKey = process.env.RESEND_API_KEY;
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    // 1. Gmail App Password or Custom SMTP via Nodemailer
    if ((gmailUser && gmailAppPassword) || (smtpHost && smtpUser && smtpPass)) {
      try {
        const transporter =
          smtpHost && smtpUser && smtpPass
            ? nodemailer.createTransport({
                host: smtpHost,
                port: smtpPort,
                secure: smtpPort === 465,
                auth: { user: smtpUser, pass: smtpPass },
              })
            : nodemailer.createTransport({
                service: 'gmail',
                auth: { user: gmailUser, pass: gmailAppPassword },
              });

        const fromAddress = smtpHost && smtpUser ? smtpUser : gmailUser;

        await transporter.sendMail({
          from: `"COGNEXIS Portfolio" <${fromAddress}>`,
          to: contactToEmail,
          replyTo: `"${name}" <${email}>`,
          subject: `[COGNEXIS] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        });

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch (err) {
        console.error('SMTP email delivery failed:', err);
        res.status(502).json({
          delivered: false,
          configured: true,
          message:
            'Server email delivery failed. Please send your message directly using Gmail or your email app below.',
        });
        return;
      }
    }

    // 2. Resend API
    if (resendKey) {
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
            message:
              'Email provider rejected the delivery request. Please send directly using Gmail or your email app below.',
          });
          return;
        }

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch {
        res.status(502).json({
          delivered: false,
          configured: true,
          message:
            'Failed to reach email provider. Please send directly using Gmail or your email app below.',
        });
        return;
      }
    }

    // 3. Web3Forms API
    if (web3formsKey) {
      try {
        const upstream = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name,
            email,
            subject: `[COGNEXIS] ${subject}`,
            message,
          }),
        });

        const payload = (await upstream.json().catch(() => null)) as { success?: boolean } | null;
        if (!upstream.ok || !payload?.success) {
          res.status(502).json({
            delivered: false,
            configured: true,
            message:
              'Email service rejected the submission. Please send directly using Gmail or your email app below.',
          });
          return;
        }

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch {
        res.status(502).json({
          delivered: false,
          configured: true,
          message:
            'Failed to reach email service. Please send directly using Gmail or your email app below.',
        });
        return;
      }
    }

    // 4. Generic Webhook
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
            to: contactToEmail,
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!upstream.ok) {
          res.status(502).json({
            delivered: false,
            configured: true,
            message:
              'Contact webhook returned an error. Please send directly using Gmail or your email app below.',
          });
          return;
        }

        res.status(200).json({ delivered: true, configured: true });
        return;
      } catch {
        res.status(502).json({
          delivered: false,
          configured: true,
          message:
            'Failed to reach contact webhook. Please send directly using Gmail or your email app below.',
        });
        return;
      }
    }

    res.status(503).json({
      delivered: false,
      configured: false,
      message: `Your message is validated and ready, but automated server email delivery isn't connected yet. Send it directly to ${contactToEmail} using one of the quick options below:`,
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
