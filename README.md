# D.A.I.R — Direct A.I. Receptionist

This is a starter Next.js (Pages Router) project with Tailwind CSS and example components tailored for D.A.I.R (Direct A.I. Receptionist).

## What's included
- Next.js app (pages router)
- Tailwind CSS config
- Header, Hero, Features, Pricing, Contact, Footer components
- Contact API route wired to `nodemailer` (requires SMTP environment variables)
- Logo: `public/logo.png` (copied from your uploaded asset)

## How to run locally

1. Install dependencies
```
npm install
```

2. Create a `.env.local` file at project root with SMTP settings (example)
```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@example.com
SMTP_PASS=yourpassword
CONTACT_TO=you@example.com
```

If you prefer to use a 3rd-party form service, skip env vars and change the form to point to that service.

3. Run dev server
```
npm run dev
```

Open http://localhost:3000

## Notes & Next steps
- Tailwind is configured in `tailwind.config.cjs`. Adjust colors to the multi-blue/black palette.
- For production email, use a transactional email provider (SendGrid, Mailgun, SES).
- Add API docs pages and the larger content sections as outlined in your spec (Platform, Security, Case Studies, Research, Tutorials).
- To create a downloadable zip, this repo was packaged below as `DAIR-nextjs.zip`.
