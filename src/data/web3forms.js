const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 8000;

export function getWeb3FormsAccessKey() {
  return String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
}

export async function submitWeb3FormsEnquiry(enquiry) {
  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey) {
    return { ok: false, skipped: true, error: 'Web3Forms access key is not configured.' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'V5 Tech Innovations Website',
        subject: `New website enquiry - ${enquiry.service} - ${enquiry.fullName}`,
        replyto: enquiry.email,
        name: enquiry.fullName,
        email: enquiry.email,
        phone: enquiry.phone,
        service: enquiry.service,
        message: enquiry.message,
        botcheck: enquiry.botcheck || '',
        submitted_at: new Date().toISOString()
      }),
      signal: controller.signal
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      // Web3Forms normally returns JSON; keep the HTTP status as the fallback.
    }

    if (!response.ok || data?.success !== true) {
      return {
        ok: false,
        error: data?.message || data?.body?.message || `Web3Forms returned HTTP ${response.status}`
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.name === 'AbortError'
          ? 'Web3Forms request timed out.'
          : err?.message || 'Web3Forms request failed.'
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
