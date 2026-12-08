# Swami Narayan Mission Society Charitable Homoeopathic Hospital: website

React (Vite) frontend, Node.js and Express backend, Nodemailer for contact and appointment emails. No database, no CMS, no remote image hosting.

## Folder structure

```
mission-hospital-website/
├── package.json              Server dependencies and root scripts
├── .env.example              Copy to .env and fill in
├── .gitignore
├── server/
│   ├── index.js              Express app, Helmet, body limits, static serving in production
│   ├── config.js             Startup config check (never prints secrets)
│   ├── routes/forms.js       POST /api/forms/contact, POST /api/forms/appointment, rate limiting
│   ├── controllers/formsController.js
│   ├── services/mailer.js    Nodemailer transport (SMTP from environment variables)
│   ├── utils/validators.js   Server-side validation and length limits
│   └── middleware/errors.js  404 and error handling
└── client/
    ├── package.json
    ├── vite.config.js        Dev proxy /api to :5000
    ├── index.html
    ├── public/
    │   ├── robots.txt
    │   ├── sitemap.xml       Replace YOUR-DOMAIN.example before launch
    │   └── assets/images/    All local images and ASSET-MANIFEST.md
    └── src/
        ├── main.jsx, App.jsx (routes)
        ├── config/site.js    Contact details and site URL (from VITE_ env values)
        ├── data/content.js   Timeline, objectives, services, gallery, demo news
        ├── lib/api.js        Form submission helper
        ├── components/       Header, Footer, Seo, Timeline, Field, FormStatus, etc.
        ├── pages/            The 12 pages, plus NotFoundPage
        └── styles/main.css   Palette and responsive styles
```

## Install (Windows PowerShell)

Requires Node.js 18.17 or newer (check with `node -v`).

```powershell
cd mission-hospital-website
npm install
npm --prefix client install
Copy-Item .env.example .env
```

Edit `.env` in a text editor and fill in the SMTP values (see below).

## Run in development

Open two PowerShell windows in the project folder.

```powershell
# Window 1: API server on http://localhost:5000
npm run dev:server

# Window 2: website on http://localhost:5173
npm run dev:client
```

Open http://localhost:5173. Vite forwards `/api` calls to the Express server.

## Build and run in production

```powershell
npm run build          # builds client/dist
npm start              # Express serves the built site and API on PORT (default 5000)
```

Open http://localhost:5000.

## SMTP configuration

The sender is always `MAIL_FROM`, which must be an address verified with your SMTP provider. The visitor's email is used only as the reply-to address, after validation.

| Variable | Meaning |
|---|---|
| `SMTP_HOST`, `SMTP_PORT` | Provider host, usually port 587 (STARTTLS) or 465 (TLS) |
| `SMTP_USER`, `SMTP_PASS` | Credentials. Keep them only in `.env` on the server. |
| `MAIL_FROM` | Verified sender, for example `"Hospital Website <no-reply@your-verified-domain>"` |
| `HOSPITAL_EMAIL` | Inbox that receives enquiries |

Test the SMTP settings by submitting the contact form once. If it fails, the server logs only an error code (never form contents).

## Values to configure before publishing

Every `[CONFIGURE ...]` placeholder is intentional. Do not replace them with guesses.

- `VITE_PHONE`, `VITE_EMAIL`, `VITE_HOURS`, `VITE_WHATSAPP_NUMBER` (digits, country code first; empty = WhatsApp button goes to the contact page)
- `VITE_SITE_URL` and `SITE_URL`; also replace `YOUR-DOMAIN.example` in `client/public/robots.txt` and `client/public/sitemap.xml`
- Privacy Policy: retention period, date, and privacy contact (in `PrivacyPolicyPage.jsx`)
- Verify current services, consultation availability, staff, schedules and whether the planned institutes are operating (see the pending-verification notes on the Services and Ashram pages)
- Replace placeholder images listed in `client/public/assets/images/ASSET-MANIFEST.md`

Rebuild after changing any `VITE_` value, because Vite reads them at build time.

## Deployment notes

- Run `npm run build` then `npm start` behind HTTPS (for example Nginx, Render, Railway or a VPS with PM2).
- Set `TRUST_PROXY=1` when behind one reverse proxy, so rate limiting uses the real visitor IP.
- The rate limiter stores counts in memory. For multiple server instances, use a shared store.
- Set `NODE_ENV=production`.

## Manual testing checklist

- [ ] All 12 pages load at their clean URLs (for example `/our-history`) directly and on refresh
- [ ] Header links, footer links and in-page links work; mobile menu opens and closes with the button and Escape
- [ ] Floating WhatsApp button is visible on every page
- [ ] Contact form: empty submit shows field errors; valid submit shows success; the email arrives at `HOSPITAL_EMAIL` with the visitor in reply-to
- [ ] Appointment form: past date rejected; date more than 90 days ahead rejected; consent required; success message says it is not a confirmed appointment
- [ ] Honeypot: filling the hidden "Website" field does not send an email
- [ ] Rate limit: more than 10 submissions in 15 minutes from one device returns a 429 message
- [ ] Gallery filters switch correctly and placeholders are clearly placeholders
- [ ] Layout checked at about 360px, 768px and 1280px widths
- [ ] Keyboard only: tab through the nav, form and buttons; focus is visible
- [ ] No console errors; `view-source` shows unique titles and meta descriptions per page

## Sources and caveats

Historical content comes from the supplied `Ashram-history.docx` and two notice-board photographs. Dates, figures and activities are historical claims and have not been independently verified. Figures such as annual patient numbers are not published as current facts. The planned cancer institute, old-age home and orphanage are described as plans only. The supplied document also contains personal estate and will details; they were deliberately left out of the website.
