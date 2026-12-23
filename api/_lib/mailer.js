import nodemailer from 'nodemailer';

export function getMailTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    ...(port === 587 && !secure ? { requireTLS: true } : {}),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function resolveRecipientEmail(db, preferredEnvKeys = []) {
  for (const key of preferredEnvKeys) {
    const val = String(process.env[key] || '').trim();
    if (val) return val;
  }
  const admin = await db.collection('admins').findOne({}, { projection: { email: 1 } });
  return (
    admin?.email ||
    String(process.env.ADMIN_DEFAULT_EMAIL || '').trim() ||
    'hr@v5tech.ai'
  );
}

