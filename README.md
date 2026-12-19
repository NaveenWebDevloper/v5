# V5 Tech Innovations Website

A responsive React website for V5 Tech Innovations, an AI, cybersecurity, staffing and IT consulting firm with offices in Sterling, Virginia and Hyderabad, India.

## Tech stack

- **Frontend:** React 19, Vite 6, React Router 7
- **Animation:** GSAP + ScrollTrigger, Lenis smooth scrolling
- **Backend:** Vercel serverless functions in `api/`, MongoDB (`mongodb` driver)
- **Auth:** scrypt password hashing, signed session cookies, one-time password reset tokens

## Commands

```bash
npm install
npm run dev      # local dev server (also emulates /api routes)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string (required) |
| `MONGODB_DB` | Database name, defaults to `v5tech` |
| `ADMIN_SESSION_SECRET` | Secret used to sign admin session cookies |
| `ADMIN_RECOVERY_KEY` | Key required for the forgot-password flow |
| `ADMIN_DEFAULT_EMAIL` / `ADMIN_DEFAULT_PASSWORD` | One-time seed for the first admin account |
| `VITE_WEB3FORMS_ACCESS_KEY` | Public Web3Forms form access key used to email enquiry notifications from the browser |

SMTP email delivery uses `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`. Job-application email settings are `JOB_APPLICATION_TO_EMAIL` (optional; falls back to `ENQUIRY_TO_EMAIL`, then the admin account email) and `JOB_APPLICATION_FROM_EMAIL` (optional; falls back to `ENQUIRY_FROM_EMAIL`). The legacy `/api/enquiry` handler also supports `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, and `ENQUIRY_WEBHOOK_URL`.

The live enquiry form saves every enquiry to MongoDB and then sends an admin notification through Web3Forms directly from the browser. Web3Forms recommends browser-side submissions; server-side submissions require a paid plan with a whitelisted server IP. The recipient inbox is configured in the Web3Forms dashboard. New job applications are saved to MongoDB and emailed to the configured admin recipient through SMTP when the SMTP settings are present.

## Pages

`/`, `/ai-services`, `/cybersecurity`, `/it-consulting`, `/staffing`, `/rpo`, `/payroll`, `/about`, `/careers`, `/jobs/:slug` (job detail pages), `/services/:slug` (generated service pages), `/terms-of-use`, `/privacy-policy`, plus the admin area under `/admin`.

The admin area is intentionally hidden: double-tap the logo in the header or footer to open `/admin`.

## Admin features

Sign in with the seeded admin credentials to:

- Review and manage **service enquiries** (status, delete, CSV export)
- Review and manage **job applications** (status, delete, CSV export), including private resume downloads and LinkedIn profile URLs
- Post, edit, close/reopen and delete **job listings** shown on the Careers page
- Add, rename, remove and reset the **job location options** used by job postings, careers filters and the application form
- Manage the **service catalogue** that powers the public website
- Update admin name, login email and password; recover a lost password with the configured recovery key

The Careers application form accepts an optional LinkedIn profile URL and an optional PDF, DOC, or DOCX resume (maximum 3 MB). Resume contents are stored privately in MongoDB GridFS and are downloadable only from the authenticated admin panel. Configure the SMTP variables above to email each new application and attach its resume to the notification.

### Managing services

The **Services** tab lists every service in MongoDB — including hidden ones — with its slug, display order, visibility and destination link. Hidden services stay in the list with a **Show on Website** button; a **Show hidden** checkbox in the list toolbar toggles whether they are displayed (on by default). Create a service with a name, slug, descriptions, icon, tags, repeatable capabilities and display order. Services without an "Existing Page Link" render at `/services/:slug` using the standard service template. Changes appear on the homepage cards, header Services dropdown, footer list, enquiry form dropdown and generated detail pages as soon as the page loads — no rebuild required.

On a fresh database, the six existing services are seeded automatically from `api/_lib/defaultServices.js` and keep linking to their dedicated pages (`/ai-services`, `/cybersecurity`, etc.). A one-time marker prevents the defaults from reappearing after an intentional delete.

### Job seeding

The six roles previously hard-coded on the Careers page are seeded into the `jobs` collection on the first API request from `api/_lib/defaultJobs.js`, which reuses `src/data/careersData.js` as the single source of truth. They are therefore editable, archiveable and deletable from the Jobs tab, and the Careers page reads them from MongoDB. A one-time `jobs_seeded_v1` marker prevents re-seeding after an intentional delete; the built-in list is only used as a fallback if the API request fails.

### Managing jobs

In the **Jobs** tab, create or edit a role with a title, optional apply-link slug, location, employment type, skills, short description and long description. The short description appears on the careers card; the long description appears at `/jobs/:slug`, linked from **View Details** on the card. The admin list also exposes both the apply link (`/careers?apply=<slug>#apply`) and the detail link. Existing legacy jobs are migrated once by the `jobs_description_split_v3` marker, which copies `summary` into both description fields and removes the unused department field.

The **Location Options** panel at the top of the Jobs tab manages the shared location list stored in MongoDB (`settings.job_locations`, served by `/api/job-locations`). Add, edit or remove locations there and click **Save Changes**; the same list then drives the job posting dropdown, the Careers location filters and the application form's Preferred location field. Renaming a location also updates existing jobs that used the old value. Careers filters additionally include locations from live jobs, so a role never disappears from the filter list. If the API is unavailable, the built-in defaults (`Suite 101, 42618 Trade W Dr, Sterling, VA 20166, USA`, `Hyderabad, India`) are used. Existing jobs that stored the short `Sterling, VA` value are upgraded once by the `jobs_location_full_address_v1` marker.

## Deployment

Deploy to Vercel (`vercel.json` handles SPA rewrites and serverless API routes). Set the environment variables above in the Vercel project settings. `public/robots.txt` disallows `/admin` and `public/sitemap.xml` lists the static public pages.
