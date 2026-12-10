# 🥂 Dinner With a Stranger

A web app that helps students meet someone new over dinner!
Built with **React + TypeScript + Astryx (design system) + Tailwind CSS + Node.js + Express + Prisma + PostgreSQL**.

---

## 🌟 Overview

**Dinner With a Stranger** is a sign-up site for students who want to meet someone new over dinner. Students fill in a short form (interests, diet, music, who they'd like to meet, group size), and the organizers use the answers to pair people up by hand and email each group.

The app is a React frontend and a small Express API that stores signups in PostgreSQL via Prisma.

## Status

- **Works:** collecting signups. The form validates in the browser and again on the server, and each signup is stored once per email.
- **Done by hand:** matching and the intro email. There is no matching code and the app sends no email. Organizers read the signups (for example with Prisma Studio), pair people following the seating rule below, and email each group themselves.
- **Not built:** an admin view, editing a signup, email verification.
- **Not deployed:** there is no live site yet.

### The seating rule

The form promises people that their preferences will be respected, so pair by this rule (it is written down as `canShareTable` in `shared/submission.ts`, with tests):

- Two people can share a table only if each one's "I'd like to have dinner with" answer includes the other. "Anyone" includes everybody.
- Someone who chose "Prefer not to say" for gender is included only by "Anyone". Their own preferences still count.
- In a group of 4, every pair at the table must pass.

## 🧠 Features

- ✅ React frontend on the **Astryx** design system, themed with the app's own rose-on-cream theme (`frontend/src/themes/dinner/`), plus Tailwind for layout
- ✅ Accessible sign-up dialog: focus is trapped and restored, errors are summarised and announced, and every target is 44px on touch screens. Motion respects reduced-motion settings
- ✅ The dialog code is lazy-loaded and preloaded when you hover or focus the button
- ✅ One shared **Zod** schema validates the signup form in the browser (inline field errors) and again on the server
- ✅ Node.js + Express API with Prisma ORM
- ✅ PostgreSQL via Docker Compose
- ✅ Spam protection: per-IP rate limiting and a honeypot field
- ✅ Privacy note and required consent before signing up; a script handles removal requests
- ✅ Matching preferences by gender (women / men / non-binary people / anyone)
- ✅ CORS restricted to configured frontend origins
- ✅ Fully typed end to end, with Vitest tests and GitHub Actions CI

## 🖼️ Screenshots

<h3>🏠 Landing Page</h3>
<p align="center"><img src="./docs/screenshots/landing.png" width="800" alt="Landing page: the headline 'Meet someone new over dinner', a Save me a seat button and a drawing of a table for four"></p>

<h3>📝 Signup Form</h3>
<p align="center"><img src="./docs/screenshots/form.png" width="800" alt="Sign-up dialog showing gender, who you'd like to have dinner with, table size and interests"></p>

---

## ⚙️ Local Setup

**Requirements:** Node.js 20.19+ (22 recommended, see `.nvmrc`), Docker

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Jalil-g/dinner-with-a-stranger.git
cd dinner-with-a-stranger
```

### 2️⃣ Install (from the repo root)

This is an npm workspaces monorepo (`shared`, `backend`, `frontend`). One install at the root covers everything, builds `shared/` and generates the Prisma client.

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3️⃣ Database

```bash
npm run db:up -w backend           # starts Postgres on localhost:5433
npm run prisma:deploy -w backend   # applies migrations
```

### 4️⃣ Run

```bash
npm run dev:backend    # terminal 1: API on http://localhost:5174
npm run dev:frontend   # terminal 2: http://localhost:5173
```

Now open http://localhost:5173 🎉

If you edit `shared/submission.ts`, also run `npm run dev:shared` so it rebuilds on save.

### Root scripts

| Script | What it does |
| --- | --- |
| `npm run build` | Builds shared, backend and frontend |
| `npm run typecheck` | Builds shared, then typechecks backend and frontend |
| `npm run lint` | Lints shared, backend and frontend |
| `npm test` | Runs the Vitest suites (shared schema and API) |
| `npm run theme:build -w frontend` | Rebuilds the Astryx theme after editing `dinnerTheme.ts` |
| `npm run dev:backend` / `dev:frontend` / `dev:shared` | Dev servers / watch mode |

## 🌿 Environment Variables

| File | Variable | Example | Description |
| --- | --- | --- | --- |
| `backend/.env` | `DATABASE_URL` | `postgresql://dws:dws@localhost:5433/dws?schema=public` | Postgres connection string |
| `backend/.env` | `PORT` | `5174` | API port |
| `backend/.env` | `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |
| `backend/.env` | `TRUST_PROXY` | `0` | Number of reverse proxies in front of the API (`1` on Render/Fly/Railway) so rate limiting sees real client IPs. The API logs a warning at startup if this is `0` while `NODE_ENV=production` |
| `backend/.env` | `SUBMIT_RATE_LIMIT` | `20` | Max accepted signups per IP per 15 minutes (rejected, invalid requests don't count) |
| `frontend/.env` | `VITE_API_BASE_URL` | `http://localhost:5174` | Backend base URL. Required for production builds: `vite build` fails without it |

`.env` files are git-ignored. Only the `.env.example` templates are committed.

## 🧩 API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/submit` | Create a signup. `201 {"ok":true}` on success, `400` on invalid input or missing consent, `429` if rate limited |

A second signup with an email that is already on the list also gets `201 {"ok":true}` and leaves the original answers untouched. The API deliberately gives the same answer either way, so it can't be used to find out whether someone has signed up.

Campus Wi-Fi often puts many students behind one public IP, so raise `SUBMIT_RATE_LIMIT` if you expect a sign-up rush at an event.

## 📚 Database Schema (Prisma)

```prisma
model Submission {
  id        String   @id @default(cuid())
  createdAt DateTime @default(now())

  email       String   @unique
  name        String
  program     String?
  gradYear    Int?
  interests   String[]
  diet        String?
  bio         String?
  musicGenres String[]

  gender          String   // "Woman" | "Man" | "Non-binary" | "Prefer not to say"
  matchPreference String[] // genders they want to be matched with, e.g. ["Woman", "Non-binary"], or ["Anyone"]
  groupSize       Int      // 2 or 4

  privacyVersion Int?     // version of the privacy note agreed to (null before versioning)
}
```

To browse the data locally:

```bash
cd backend && npm run prisma:studio
```

## 🔒 Privacy

The signup form shows a short "How we use your info" note and requires a consent checkbox (also enforced by the API). The note promises that:

- answers are only used for matching and only organizers can see them
- matched people receive each other's name and email to coordinate
- gender is only used to respect matching preferences
- data is never sold or shared with anyone else

Keep these promises true as features are added (e.g. the intro email and the matching algorithm).

### Handling a removal request

Anyone can ask for their signup to be deleted. With `DATABASE_URL` pointing at the right database (in `backend/.env` or the environment), run:

```bash
npm run delete-signup -w backend -- someone@example.com
```

It deletes the row for that email (case and surrounding spaces don't matter) and prints whether one was found. Reply to the person once it's done.

## 🚀 Deployment

The app is not deployed anywhere yet. These are the commands to use when it is.

Both apps depend on the `shared` workspace, so install and build from the **repo root**, not from inside `backend/` or `frontend/`.

**Install with `npm ci --include=dev`.** The build needs devDependencies (TypeScript compiles `shared`, `backend` and `frontend`; the Prisma CLI generates the client and applies migrations). Many hosts, Render among them, set `NODE_ENV=production`, which makes a plain `npm ci` skip devDependencies; the install then fails with `tsc: command not found`. `--include=dev` installs them regardless.

**Frontend:** deploy on Vercel, Netlify, or Render as a static site.

- Build command: `npm ci --include=dev && npm run build -w shared && npm run build -w frontend`
- Output directory: `frontend/dist`
- Set `VITE_API_BASE_URL` to your backend URL. It is required: a production build without it stops with an error rather than shipping a site that calls `localhost`.

**Backend:** host on Render, Fly.io, or Railway with a managed PostgreSQL instance.

- Build: `npm ci --include=dev && npm run build -w shared && npm run build -w backend && npm run prisma:deploy -w backend`
- Start: `npm start -w backend`

Environment:

```bash
DATABASE_URL="postgresql://user:password@host:5432/dws?schema=public"
PORT=8080
CORS_ORIGIN=https://your-frontend-url.com
TRUST_PROXY=1
```

## 🧭 Folder Structure

```
dinner-with-a-stranger/
├── shared/
│   ├── submission.ts               # Zod schema, options, limits and the seating rule
│   └── submission.test.ts
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── routes/submissions.ts   # POST /api/submit
│   │   ├── scripts/delete-signup.ts # removal requests: npm run delete-signup -w backend -- <email>
│   │   ├── app.ts                  # Express app setup
│   │   ├── app.test.ts             # API tests (Vitest + supertest)
│   │   ├── config.ts               # env config
│   │   ├── db.ts                   # Prisma client
│   │   └── index.ts                # server entry point
│   ├── docker-compose.yml
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/             # Hero, SignupDialog, ThankYouDialog, TableIllustration, Footer
│   │   ├── themes/dinner/          # Astryx theme source (dinnerTheme.ts) and its built output
│   │   ├── astryx-themes.ts        # generated by the Astryx CLI
│   │   ├── lib/api.ts              # API client
│   │   ├── privacy.ts              # privacy note details (organizers, contact, retention)
│   │   ├── signupForm.ts           # form draft state and conversion to the API payload
│   │   ├── constants.ts            # display-only labels
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── AGENTS.md                   # Astryx usage notes for coding agents
│   ├── .env.example
│   └── vite.config.ts
│
├── docs/screenshots/
├── .github/workflows/ci.yml        # install, build, typecheck, lint, test
├── DESIGN.md                       # visual system (tokens, type, components)
├── PRODUCT.md                      # product context
├── package.json                    # npm workspaces root
├── package-lock.json
├── LICENSE
└── README.md
```

## 🌱 Future Roadmap

- 🤝 A matching script that proposes tables using the seating rule
- 📧 Email verification and intro emails when matched
- 🧑‍💻 Admin dashboard for managing signups
- 🌍 Cloud deployment (Render + Vercel)
- 🪩 Improved matching preferences and filters

## 🧑‍🍳 Author

Built by Jalil G. — connecting students through good food and great conversation 🍝

> “Good food tastes better with great company.”

## 🛡️ License

[MIT](./LICENSE) © 2025 Jalil G.
