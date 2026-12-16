/**
 * Vercel Serverless Function: POST /api/enquiry
 * Validates enquiry submissions and forwards them to info@v5tech.ai (via Resend)
 * and/or a CRM/Slack webhook when configured via environment variables.
 */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    var body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    var fullName = String(body.fullName || '').trim();
    var email = String(body.email || '').trim();
    var company = String(body.company || '').trim();
    var phone = String(body.phone || '').trim();
    var service = String(body.service || '').trim();
    var contactMethod = String(body.contactMethod || 'Email').trim();
    var message = String(body.message || '').trim();

    if (!fullName || !email || !service || message.length < 10) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required fields.'
      });
    }

    var toEmail = process.env.ENQUIRY_TO_EMAIL || 'info@v5tech.ai';
    var fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'V5 Tech Website <onboarding@resend.dev>';
    var subject = 'New Enquiry - ' + service + ' - ' + fullName;
    var textBody = [
      'New enquiry from the V5 Tech Innovations website',
      '--------------------------------------------------',
      'Full name: ' + fullName,
      'Business email: ' + email,
      'Company name: ' + (company || 'Not provided'),
      'Contact number: ' + (phone || 'Not provided'),
      'Service required: ' + service,
      'Preferred contact method: ' + contactMethod,
      '',
      'Message:',
      message
    ].join('\n');

    var delivered = false;

    if (process.env.RESEND_API_KEY) {
      var emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + process.env.RESEND_API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: subject,
          text: textBody
        })
      });
      if (!emailResp.ok) {
        var errText = await emailResp.text();
        console.error('Resend API error:', emailResp.status, errText);
        return res.status(502).json({
          ok: false,
          error: 'Unable to deliver your enquiry right now. Please email info@v5tech.ai directly.'
        });
      }
      delivered = true;
    }

    if (process.env.ENQUIRY_WEBHOOK_URL) {
      await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName,
          email: email,
          company: company,
          phone: phone,
          service: service,
          contactMethod: contactMethod,
          message: message,
          submittedAt: new Date().toISOString()
        })
      });
      delivered = true;
    }

    if (!delivered) {
      console.log('[ENQUIRY_LOGGED]', JSON.stringify({
        fullName: fullName,
        email: email,
        company: company,
        phone: phone,
        service: service,
        contactMethod: contactMethod,
        message: message,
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
};
