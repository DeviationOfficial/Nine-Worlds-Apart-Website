# Nine Worlds Apart — Website

Production-ready marketing site for **Nine Worlds Apart**, a UK cinematic music production company led by composer Samuel Antony. Built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Radix UI** primitives (shadcn-style patterns).

## Requirements

- Node.js 20 LTS (recommended) or 18+

## Setup

```bash
npm install
```

## Environment

Copy the example file and set your public URL (used for absolute Open Graph and canonical links):

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain (for example `https://your-domain.com`). On Vercel, add the same variable under **Project → Settings → Environment Variables**. If unset, the app falls back to `VERCEL_URL` or `http://localhost:3000` in development.

## Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Replace images and audio

- **Track artwork and MP3s**: Add files under `public/` and update `audioSrc` and `artworkSrc` in `lib/site-data.ts` for each entry in `musicTracks`. The default paths point at `public/placeholders/REPLACE-*.mp3` — when you add a real file, remove the `REPLACE-` filename pattern so the audio player can load the asset.
- **About section / hero (optional)**: The About section uses `public/placeholders/artwork-placeholder.svg`. Replace with a photograph in `public/` and update the `Image` `src` in `components/About.tsx`.
- **Social links**: The Contact section lists “social (placeholders)” with disabled `href="#"` links. Add real URLs in `components/Contact.tsx` (or move them to `lib/site-data.ts`) when you are ready; do not ship fake profiles.

## Contact form and email

The form posts JSON to `POST /api/contact`. The handler in `app/api/contact/route.ts` validates the payload and **logs to the server console** by default.

To send email in production, integrate one of the following in `app/api/contact/route.ts` after a successful `validate()`:

- **Resend** — recommended on Vercel: create an API key, verify your domain, and call `resend.emails.send({ from, to, subject, html })`.
- **Nodemailer** — with your SMTP host (e.g. your domain mail provider). Keep credentials in `process.env` only, never in client code.

Example (pseudo-code):

```ts
// await resend.emails.send({
//   from: "Nine Worlds Apart <inbox@your-domain.com>",
//   to: "sam@samuelantonymusic.com",
//   subject: `Project: ${projectType}`,
//   html: `<p>${message}</p>`,
// });
```

Set rate limiting or a CAPTCHA for public forms if you expect abuse.

## Deploy on Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In [Vercel](https://vercel.com), import the repository.
3. **Framework Preset:** Next.js (auto-detected).
4. **Build command:** `npm run build` (default).
5. **Output:** Next.js default.
6. Add `NEXT_PUBLIC_SITE_URL` in Environment Variables.
7. Deploy. Trigger redeploys when you change environment variables.

## Project structure (high level)

- `app/` — App Router layout, home page, global styles, `api/contact`
- `components/` — Page sections, UI building blocks, `CinematicBackground`, `AudioPlayer`
- `lib/site-data.ts` — Central copy, tracks, and site constants
- `public/placeholders/` — Replaceable art and file naming for audio

## Security

Use a patched Next.js release; run `npx fix-react2shell-next` or follow the [Next.js security advisories](https://nextjs.org/blog) and upgrade the `next` and `eslint-config-next` versions in `package.json` to the current patched line for your minor version.

## Legal naming

- Public copy uses **“Nine Worlds Apart”** (never “9 Worlds Apart”).
- The legal name **NINE WORLDS APART LIMITED** and company number appear in the footer only, as in the spec.

## Licence

Proprietary. All rights reserved by the project owner.
