import nodemailer from 'nodemailer';

/**
 * Vercel Serverless Function: POST /api/enquiry
 * Sends enquiry emails directly to info@v5tech.ai using Nodemailer (SMTP)
 * and optionally forwards to a CRM/Slack webhook (ENQUIRY_WEBHOOK_URL).
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const company = String(body.company || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || '').trim();
    const contactMethod = String(body.contactMethod || 'Email').trim();
    const message = String(body.message || '').trim();

    if (!fullName || !email || !service || message.length < 10) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required fields.'
      });
    }

    const toEmail = process.env.ENQUIRY_TO_EMAIL || 'info@v5tech.ai';
    const subject = `New Enquiry - ${service} - ${fullName}`;
    const textBody = [
      'New enquiry from the V5 Tech Innovations website',
      '--------------------------------------------------',
      `Full name: ${fullName}`,
      `Business email: ${email}`,
      `Company name: ${company || 'Not provided'}`,
      `Contact number: ${phone || 'Not provided'}`,
      `Service required: ${service}`,
      `Preferred contact method: ${contactMethod}`,
      '',
      'Message:',
      message
    ].join('\n');

    let delivered = false;

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });

      await transporter.sendMail({
        from: process.env.ENQUIRY_FROM_EMAIL || `"V5 Tech Website" <${process.env.SMTP_USER}>`,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody
      });
      delivered = true;
    }

    if (process.env.ENQUIRY_WEBHOOK_URL) {
      await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          company,
          phone,
          service,
          contactMethod,
          message,
          submittedAt: new Date().toISOString()
        })
      });
      delivered = true;
    }

    if (!delivered) {
      console.log('[ENQUIRY_LOGGED]', JSON.stringify({
        fullName,
        email,
        company,
        phone,
        service,
        contactMethod,
        message,
        submittedAt: new Date().toISOString()
      }));
    }

    return res.status(200).json({
      ok: true,
      message: 'Thank you for contacting V5 Tech Innovations. Our team will respond within one business day.'
    });
  } catch (err) {
    console.error('Enquiry handler error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Something went wrong while sending your enquiry. Please try again.'
    });
  }
}
