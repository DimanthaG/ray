# Raytronics

Raytronics Group company website and admin dashboard. Next.js 16 (App Router), React 19, Tailwind CSS 3, Supabase, NextAuth 4 and Cloudinary.

## Requirements

- Node.js 22 or newer
- npm

## Setup

```bash
npm ci
npm run dev
```

The site runs at http://localhost:3000. Put environment variables in `.env.local`.

## Environment variables

| Name | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (inlined at build time) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (inlined at build time) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side admin queries. Falls back to the anon key if unset |
| `NEXTAUTH_SECRET` | Signs the session token. Required in production |
| `NEXTAUTH_URL` | Public URL of the site, read by NextAuth |
| `ADMIN_EMAIL` | Admin login at `/login` |
| `ADMIN_PASSWORD` | Admin login at `/login` |
| `GOOGLE_CLIENT_ID` | Google provider options in `lib/auth.ts` |
| `GOOGLE_CLIENT_SECRET` | Google provider options in `lib/auth.ts` |
| `CLOUDINARY_CLOUD_NAME` | Image uploads |
| `CLOUDINARY_API_KEY` | Image uploads |
| `CLOUDINARY_API_SECRET` | Image uploads |

`/admin/*` is protected by `proxy.ts`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (includes type checking) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check only (run after a build or `npx next typegen`) |
