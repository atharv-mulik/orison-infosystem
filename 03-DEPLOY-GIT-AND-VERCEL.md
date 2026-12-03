# File 3: Git & Vercel Deployment Guide

This guide covers pushing the **Orison Info System** project to GitHub/Git and deploying it to **Vercel**—including important serverless architecture notes for the Express API and SQLite database.

---

## Part 1: Initialize Git & Push to GitHub

A `.gitignore` file has been added to exclude `node_modules/`, `dist/`, `.env*`, and local SQLite files (`server/data/*.db*`).

### 1. Initialize & Commit Locally
```bash
cd C:\Users\Atharv\.gemini\antigravity\scratch\orison-infosystem

git init
git branch -M main
git add .
git status   # Verify node_modules, dist, and *.db are NOT staged
git commit -m "feat: modernized dynamic Orison Info System full-stack app"
```

### 2. Connect Remote Repository & Push
Create an empty repository on GitHub (e.g., `orison-infosystem-web`), then run:
```bash
git remote add origin https://github.com/<your-username>/orison-infosystem-web.git
git push -u origin main
```

---

## Part 2: Important Note Before Deploying to Vercel

Vercel runs frontend assets as static files and backend code as **stateless Serverless Functions** with a **read-only/ephemeral filesystem**:
- A long-running `app.listen(4000)` server does **not** stay alive on Vercel.
- A local SQLite file (`server/data/orison.db`) cannot persist writes across cold starts on Vercel serverless instances.

Choose one of the two production deployment paths below depending on your hosting preference:

---

## Option A: Deploy Full-Stack on Vercel (Serverless Express + Managed Cloud DB)

Use this option if you want **both frontend and `/api/*` hosted inside one Vercel project**.

### Step 1: Add a Vercel Serverless Entrypoint & `vercel.json`
1. Export `app` from `server/index.js` (calling `app.listen(...)` only when not running on Vercel, i.e., `if (!process.env.VERCEL)`).
2. Create `api/[...path].js` at the project root:
   ```js
   import app from '../server/index.js';
   export default app;
   ```
3. Create `vercel.json` at the project root:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "rewrites": [
       { "source": "/api/(.*)", "destination": "/api/[...path]" },
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

### Step 2: Replace Local SQLite File With a Serverless Database
Swap `server/data/orison.db` in `server/db.js` for a persistent cloud database so consultations, applications, and CMS posts persist across deployments:
- **Turso (libSQL / SQLite-compatible):** Minimal SQL changes via `@libsql/client` (`TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`).
- **Neon / Supabase / Vercel Postgres:** Standard PostgreSQL (`DATABASE_URL`).

### Step 3: Deploy via Vercel Dashboard or Vercel CLI
#### Via GitHub Integration (Recommended):
1. Sign in to [vercel.com](https://vercel.com) → **Add New Project**.
2. Import your GitHub repository `orison-infosystem-web`.
3. Confirm Build Settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `22.x` (Project Settings → General → Node.js Version)
4. Add environment variables (`DATABASE_URL` or `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`) under **Settings → Environment Variables**.
5. Click **Deploy**. Every future `git push origin main` triggers automatic CI/CD deployment.

#### Via Vercel CLI:
```bash
npm i -g vercel
vercel login
vercel           # Preview deployment
vercel --prod    # Production deployment
```

---

## Option B: Split Deployment (Keep `node:sqlite` As-Is With Zero Code Changes)

Use this option if you want to deploy immediately **without changing `server/db.js`**:

1. **Deploy the Express + SQLite Backend (`server/`) to a Persistent Node Host** (Render, Railway, or Fly.io):
   - Set **Start Command:** `npm start`
   - Set **Node Version:** `22`
   - Attach a **Persistent Disk** mounted at `/app/server/data` (or project `server/data`) so `orison.db` survives restarts/redeploys.
   - Note your live backend URL (e.g., `https://orison-api.onrender.com`).

2. **Deploy the Vite React Frontend to Vercel:**
   - Add a `vercel.json` rewrite in the repo pointing `/api/*` to your persistent backend:
     ```json
     {
       "buildCommand": "npm run build",
       "outputDirectory": "dist",
       "rewrites": [
         { "source": "/api/(.*)", "destination": "https://orison-api.onrender.com/api/$1" },
         { "source": "/(.*)", "destination": "/index.html" }
       ]
     }
     ```
   - Push `vercel.json` to GitHub (`git add vercel.json && git commit -m "chore: add vercel api proxy" && git push`) and import the repo in Vercel.

---

## Post-Deployment Verification Checklist
- [ ] Homepage (`/`) loads with Dark/Light toggle working.
- [ ] `/services/ai-solutions` and `/industries/healthcare` resolve without 404 on hard refresh (SPA fallback rewrite active).
- [ ] `/estimator` returns live calculations from `POST /api/estimator`.
- [ ] Submitting a consultation creates a `ORI-YYYY-XXXX` ticket and appears in `/admin`.
- [ ] Newsletter subscription in the footer returns a confirmation message.
- [ ] Custom domain (`orisoninfosystem.com`) and HTTPS are bound in Vercel → **Settings → Domains**.
