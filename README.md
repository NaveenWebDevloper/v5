# V5 Tech Innovations Website

A responsive one-page static website for V5 Tech Innovations, a staffing and IT consulting firm.

## Files

- `index.html` — homepage (hero, services, about, why choose us, CTA, enquiry form, footer)
- `styles.css` — responsive styling
- `script.js` — mobile navigation, form validation, WhatsApp links, enquiry form mailto handoff

## Features

- WhatsApp floating chat button and WhatsApp CTAs
- Enquiry form with client-side validation
- Mobile-friendly navigation
- Accessible form labels and keyboard focus states
- Responsive layout for desktop, tablet, and mobile

## Configuration

Before going live, update the contact details in `index.html` and the configuration block at the top of `script.js`:

```js
var CONFIG = {
  whatsappNumber: '17038140753',
  whatsappMessage: 'Hello V5 Tech Innovations, I would like to learn more about your services.',
  enquiryEmail: 'info@v5tech.ai'
};
```

The enquiry form opens the visitor's email client with a pre-filled message. To receive submissions directly on the site, connect a form service such as Formspree, Netlify Forms, or Web3Forms.

## Deployment

This repository can be hosted with GitHub Pages:

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save. Your site will be available at `https://<username>.github.io/<repo-name>/`.

No build step is required.
