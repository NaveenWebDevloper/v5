# Domain cutover guide — replace the Hostinger website with this Vercel deployment

This guide takes the existing domain (currently serving the old website on Hostinger) and points it at the new React/Vite site deployed on Vercel, **without losing email or other DNS services**.

Examples below use `v5tech.ai` / `www.v5tech.ai`. Replace them with your actual domain if different.

**Golden rule:** do not delete anything on Hostinger first. The old site stays live until the DNS change takes effect, which gives you an instant rollback path.

---

## 0. Before you start — collect this information

You need access to:

- [ ] The Vercel project (or ability to import the GitHub repo `NaveenWebDevloper/v5`)
- [ ] Hostinger hPanel → **Domains → DNS** (or wherever DNS is actually managed)
- [ ] MongoDB Atlas (connection string, database user, Network Access)
- [ ] Your domain registrar, if the domain is not registered at Hostinger
- [ ] Email provider's MX/TXT/SPF/DKIM values (if email is on the domain)

Run these now and save the output somewhere safe — they are your rollback values:

```bash
dig NS   v5tech.ai +short      # which provider controls DNS
dig A    v5tech.ai +short      # current Hostinger IP for the apex domain
dig A    www.v5tech.ai +short  # current IP/CNAME target for www
dig MX   v5tech.ai +short      # email routing — MUST be preserved
dig TXT  v5tech.ai +short      # SPF / verification records — MUST be preserved
```

Fill in this table as you go:

| Hostname | Type | Old value (Hostinger) | New value (from Vercel) | Notes |
|---|---|---|---|---|
| `v5tech.ai` (`@`) | A | | | Website apex |
| `www.v5tech.ai` | CNAME | | | Website `www` |
| `v5tech.ai` (`@`) | MX | | keep unchanged | Email |
| `v5tech.ai` (`@`) | TXT | | keep unchanged | SPF / verification |
| other subdomains | A/CNAME | | keep unchanged | e.g. `mail.`, `ftp.` |

Also back up the old Hostinger site (files + any database) before proceeding.

**Lower the TTL** of the existing `@` and `www` records to `300` seconds in Hostinger at least a few hours (ideally 24 h) before the switch. This makes the change propagate faster and makes rollback quicker.

---

## 1. Legacy image URLs — already fixed in this repo

The team photo used to load from the old WordPress site:

```
https://www.v5tech.ai/wp-content/uploads/2024/10/about-Is.jpg
```

That path will not exist once DNS points to Vercel. It has been copied into the repo at `public/images/about-team.jpg`, and both `HomePage.jsx` and `AboutPage.jsx` now use:

```jsx
<img ... src="/images/about-team.jpg" ... />
```

Commit and push this change before the cutover so Vercel rebuilds with the local image. If you restore from an older backup, confirm the file exists and that no `wp-content` URLs remain:

```bash
ls -l public/images/about-team.jpg
grep -R "wp-content" src public || echo "No legacy image URLs left"
```

---

## 2. Deploy and verify the app on Vercel

### 2.1 Import the repository

1. Go to <https://vercel.com/dashboard> → **Add New… → Project**.
2. Import the GitHub repository `NaveenWebDevloper/v5`.
3. Configure the project:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `vite build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

`vercel.json` in the repo already handles SPA rewrites and the `/api/*` serverless functions, so no extra routing config is needed.

### 2.2 Add environment variables

In the Vercel project: **Settings → Environment Variables**. Add these for **Production** (and Preview if you want preview builds to work):

| Variable | Example / source |
|---|---|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `MONGODB_DB` | `v5tech` |
| `ADMIN_SESSION_SECRET` | Long random string |
| `ADMIN_RECOVERY_KEY` | Different long random string |
| `ADMIN_DEFAULT_EMAIL` | `hr@v5tech.ai` (only used to seed the first admin) |
| `ADMIN_DEFAULT_PASSWORD` | Strong temporary password; change it after first login |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms form access key for enquiry email notifications |

Do **not** put real values in `.env` and commit them — `.env` is git-ignored. `.env.example` contains placeholders only.

### 2.3 Allow Vercel to reach MongoDB Atlas

In MongoDB Atlas:

1. **Database Access** → confirm the user in `MONGODB_URI` has `readWrite` on the `v5tech` database.
2. **Network Access** → allow access from Vercel. The simplest option is `0.0.0.0/0`; a tighter option is the Vercel integration / IP ranges. If you skip this, every `/api/*` call will fail with a timeout or 500.

### 2.4 Smoke-test the Vercel URL before touching DNS

Open your `*.vercel.app` deployment URL and check:

- [ ] Homepage loads, all six (or current) service cards render
- [ ] `/careers` shows the six seeded jobs
- [ ] `/api/services` returns JSON with `ok: true`
- [ ] `/api/jobs` returns JSON with `ok: true`
- [ ] `/admin/login` works with the seeded admin credentials
- [ ] `npm run build` equivalent succeeded in the Vercel deploy log

The API is the source of truth for services, jobs, enquiries and applications. If these checks pass, the app is ready for the domain.

---

## 3. Add the domain inside Vercel

1. Vercel project → **Settings → Domains**.
2. Click **Add Existing**.
3. Enter `v5tech.ai`.
4. Vercel will also offer to add `www.v5tech.ai` — accept it. Add it explicitly if it is not added for you.
5. Vercel shows the **exact DNS values for this project**:
   - an **A** record value for the apex (`v5tech.ai`)
   - a **CNAME** target for `www.v5tech.ai`
6. Copy both values into the table from Step 0.

> Do **not** copy an A record or CNAME from another Vercel project or an old tutorial. Vercel assigns project-specific addresses, and the dashboard values are the authoritative ones.

**Choose one canonical hostname.** This repo's `sitemap.xml` and `robots.txt` already point to `https://www.v5tech.ai/`, so the least-surprising choice is **`www.v5tech.ai` as canonical** and redirect the apex to it. If you prefer the apex (`v5tech.ai`) as canonical, update `public/sitemap.xml` and `public/robots.txt` before the cutover, then set the redirect the other way.

Set the redirect in **Settings → Domains → … → Redirect** for the non-canonical hostname.

---

## 4. Point the DNS at Vercel (the actual switch)

### Where to make the change

- If Hostinger is the **DNS authority** (`dig NS v5tech.ai` shows Hostinger nameservers): log in to **hPanel → Domains → DNS / DNS Zone Editor**.
- If DNS is managed elsewhere (registrar, Cloudflare, etc.): make the change there instead — changing the Hostinger hosting account alone will not do anything.
- If Cloudflare is in front of the site, make sure the records are **DNS only** (grey cloud), not proxied, until Vercel verifies the domain.

### Records to change

| Name | Type | Value |
|---|---|---|
| `@` (or `v5tech.ai`) | `A` | the A value shown in Vercel **Settings → Domains** |
| `www` | `CNAME` | the CNAME target shown in Vercel **Settings → Domains** |

Steps:

1. Open the DNS editor at the authoritative provider.
2. Edit the existing `@` **A** record: replace the Hostinger IP with Vercel's A value. Do not add a second A record — remove the old one.
3. Edit the existing `www` **CNAME** record: replace its target with Vercel's CNAME target. Hostinger may accept either `www` or the full `www.v5tech.ai` in the Name field.
4. Delete **conflicting** records for the same names:
   - old `A`, `AAAA` or `CNAME` records for `@` and `www` that still point to Hostinger
   - an `AAAA` record for `@`/`www` can make Vercel's configuration invalid — remove it unless Vercel explicitly provides one
   - a `CNAME` at the apex is invalid — the apex must use `A`/`ALIAS`
5. **Leave every MX, TXT, SPF, DKIM, DMARC and NS record alone.** Email and domain verification depend on them.
6. Save the records and set TTL back to `300`–`3600` seconds if you changed it.
7. Do **not** change the domain's nameservers. Keeping Hostinger DNS and changing only two website records is the safest path. Moving nameservers means you must migrate *all* DNS records, including email.

The old website files can stay on Hostinger; they simply receive no traffic once DNS points to Vercel.

---

## 5. SSL certificate and DNS propagation

Vercel issues and renews a TLS certificate automatically once the records point to it.

1. In **Settings → Domains**, the status should move from *Pending* to **Valid Configuration** / *Ready*.
2. Certificate provisioning can take a few minutes to a few hours.
3. Check propagation from your terminal:

```bash
dig A     v5tech.ai +short
dig CNAME www.v5tech.ai +short
dig MX    v5tech.ai +short      # should still show your email provider
```

You can also check what Vercel's own nameservers publish, independent of local caches:

```bash
dig A v5tech.ai +short @ns1.vercel-dns.com
```

Allow **0–48 hours** for global propagation. Some visitors may briefly see the old Hostinger site; this is normal. Test in a private/incognito window or with a different network to avoid your own browser cache.

If there is a `CAA` record on the domain, it must allow Let's Encrypt:

```
0 issue "letsencrypt.org"
```

---

## 6. Cutover verification checklist

Once the domain resolves to Vercel, test in this order:

| Check | Expected result |
|---|---|
| `https://www.v5tech.ai/` | New React homepage, no WordPress layout |
| `https://www.v5tech.ai/ai-services` | Rich AI page (SPA rewrite works, no 404) |
| `https://www.v5tech.ai/careers` | Jobs from MongoDB, filter chips work |
| `https://www.v5tech.ai/services/<new-slug>` | Generated service page for an admin-created service |
| `https://www.v5tech.ai/api/services` | JSON with `ok: true` and active services only |
| `https://www.v5tech.ai/robots.txt` | `/admin` disallowed, sitemap URL correct |
| `https://www.v5tech.ai/sitemap.xml` | Lists the canonical hostname you chose |
| Contact / enquiry form | Submitting creates a record in MongoDB `service_requests` and sends a Web3Forms notification to the admin inbox configured in Web3Forms |
| Careers application form | Submitting creates a record in MongoDB `job_requests` |
| Admin login | `/admin` works; double-tap the logo to reveal the entry point |
| Admin → Services | Hidden services remain visible with **Show on Website** |
| Admin → Jobs | Seeded jobs appear and can be edited/archived |
| Admin → Jobs → Location Options | Adding/renaming/removing a location saves to MongoDB; the careers filters, posting dropdown and application form use the new list |
| Mobile + reduced motion | Layout and animations behave correctly |
| Email to `hr@v5tech.ai` | Still arrives (MX untouched) |

If a form fails, check the Vercel **Functions** logs first — the usual cause is a missing env var or MongoDB Network Access.

---

## 7. After the cutover

1. Keep the old Hostinger site and hosting active for at least **7 days** so you can roll back.
2. Change the seeded admin password: **Admin → Credentials** (or update `ADMIN_DEFAULT_PASSWORD`).
3. Submit the new sitemap to **Google Search Console** and **Bing Webmaster Tools**, and check the preferred domain (`www` vs apex) matches Vercel's redirect.
4. Watch Search Console for 404s. Two likely sources:
   - old WordPress URLs (e.g. `/wp-content/...`) — the team photo is the known one, fixed in Step 1
   - old service/careers permalinks — add redirects in Vercel if needed
5. Once everything is stable, you can cancel or downgrade the **hosting** plan on Hostinger. Keep paying for the **domain** renewal unless you have deliberately transferred it elsewhere. Email keeps working only while its MX records and the email service remain active.
6. Update `README.md` / `guide.md` if the canonical hostname changes.

---

## 8. Rollback (if something goes wrong)

You do not need to redeploy anything — the Vercel deployment keeps its own URL.

1. In the DNS editor, change the `@` A record back to the old Hostinger IP from Step 0.
2. Change the `www` CNAME back to its old target.
3. Revert any other records you changed (only `A`/`AAAA`/`CNAME` for `@` and `www`).
4. Wait for TTL/propagation (usually minutes with a lowered TTL, up to 48 h otherwise).
5. Re-check `dig A v5tech.ai +short` and load the site in an incognito window.

Leave the Vercel domain configured; it will simply not receive traffic until you point DNS back.

---

## 9. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Vercel shows **Invalid Configuration** | Old A/AAAA/CNAME records for `@`/`www` still present | Remove conflicting records; keep only Vercel's values |
| Domain still shows the old Hostinger site | DNS propagation or browser cache | Check `dig A v5tech.ai +short`; wait for TTL; test incognito/other network |
| `www` works but apex does not (or reverse) | Only one hostname added to the Vercel project | Add both in **Settings → Domains** and set an explicit redirect |
| SSL certificate stuck / browser warning | DNS not pointing at Vercel yet, or restrictive `CAA` | Wait for propagation; add `0 issue "letsencrypt.org"` to CAA |
| Email stops arriving | MX/TXT records were changed or lost | Restore MX/SPF/DKIM from Step 0 at the authoritative DNS provider |
| `/api/*` returns 500 or times out | Missing env var or Atlas Network Access | Check Vercel env vars and Atlas `0.0.0.0/0` / Vercel IP access |
| Admin login fails after cutover | Wrong/old `ADMIN_SESSION_SECRET` or no admin seeded | Set the secret in Vercel env vars; log in once with `ADMIN_DEFAULT_EMAIL`/`PASSWORD` |
| Hidden service cannot be restored | Admin list used the public API | Fixed in code: admin loads `/api/services?all=1`; use **Show on Website** |
| Images broken on Home/About | Local image missing from the deployed build | Confirm `public/images/about-team.jpg` exists and both pages use `/images/about-team.jpg` (Step 1) |

---

## 10. Notes specific to this repository

- **Framework:** React 19 + Vite 6 + React Router 7; GSAP/Lenis for animation.
- **Build output:** `dist/`. `vercel.json` rewrites all non-API paths to `index.html` so direct links work.
- **API:** serverless functions in `/api/` using MongoDB collections `services`, `jobs`, `service_requests`, `job_requests`, `admins` and `settings`. Job location options are stored in `settings.job_locations` and served by `/api/job-locations`.
- **Seeding:** the six services and six careers roles are inserted automatically the first time the API runs against an empty database, then marked so they are never re-seeded after an intentional delete.
- **Admin entry:** intentionally hidden — double-tap the logo in the header/footer.
- **SEO:** `public/sitemap.xml` and `public/robots.txt` hard-code `https://www.v5tech.ai/`. Keep `www` canonical or edit those files before deploying.
- **Enquiry notifications:** the live form saves to MongoDB and submits to Web3Forms from the browser. Server-side Web3Forms calls are not used because Web3Forms requires a paid plan and a whitelisted server IP for those; Vercel serverless IPs are not stable.
- **Legacy endpoint:** `api/enquiry.js` can email via SMTP/webhook but is not used by the current form. No SMTP configuration is required for the website to work.

---

## Quick reference

```bash
# Current DNS
dig NS   v5tech.ai +short
dig A    v5tech.ai +short
dig A    www.v5tech.ai +short
dig MX   v5tech.ai +short

# After the change
dig A     v5tech.ai +short
dig CNAME www.v5tech.ai +short
dig A     v5tech.ai +short @ns1.vercel-dns.com

# Local checks before pushing
npm install
npm run build
npm run dev
```
