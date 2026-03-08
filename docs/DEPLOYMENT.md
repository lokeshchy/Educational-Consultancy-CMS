# Deployment guide

How to deploy **Strapi (CMS)** and **Next.js (frontend)** to the web. You can use different providers for each; the frontend only needs the public Strapi API URL.

---

## Overview

| Part | Deploy to | Notes |
|------|-----------|--------|
| **Strapi** | VPS, Render, Railway, DigitalOcean App Platform, etc. | Needs Node.js, PostgreSQL (recommended), and persistent storage for uploads. |
| **Next.js** | Vercel, Netlify, or any Node host | Set `NEXT_PUBLIC_STRAPI_API_URL` to your deployed Strapi URL. |

Strapi must be **reachable over HTTPS** by the frontend. The frontend is built with `getStaticProps` and optional ISR (`revalidate`), so it works on static hosts (Vercel, Netlify) or a Node server.

---

## 1. Deploy Strapi (CMS)

### 1.1 Production environment variables

Set these in your host’s environment (or `.env` on a VPS). **Never** use default or example values in production.

**Database (PostgreSQL recommended):**

```env
DATABASE_CLIENT=postgres
DATABASE_HOST=your-db-host
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strong-password
DATABASE_SSL=true
# If your DB uses a self-signed cert:
# DATABASE_SSL_SELF=false
```

**Server and URL:**

```env
HOST=0.0.0.0
PORT=1337
STRAPI_URL=https://your-strapi-domain.com
ADMIN_URL=/admin
NODE_ENV=production
```

**Security (generate with `openssl rand -base64 32` per value):**

```env
APP_KEYS=key1,key2
ADMIN_JWT_SECRET=your-admin-jwt-secret
API_TOKEN_SALT=your-api-token-salt
TRANSFER_TOKEN_SALT=your-transfer-token-salt
JWT_SECRET=your-jwt-secret
```

See **`strapi/SECURITY.md`** for what each secret is for.

### 1.2 Option A — Deploy with Docker (VPS: DigitalOcean, AWS EC2, etc.)

1. **Server:** Create a Linux VPS and install Docker and Docker Compose.

2. **PostgreSQL:** Use a managed database (e.g. DigitalOcean Managed DB, AWS RDS) or run Postgres in Docker. Set `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` (and `DATABASE_SSL=true` if the DB is remote).

3. **Strapi:** Clone the repo on the server (or build and push a Docker image). Use the project’s **Dockerfile**:

   ```bash
   cd strapi
   docker build -t strapi-app .
   ```

4. **Run the container** with env vars (or a `.env` file) and mount volumes for uploads and `.tmp`:

   ```bash
   docker run -d \
     --name strapi \
     -p 1337:1337 \
     -e DATABASE_CLIENT=postgres \
     -e DATABASE_HOST=... \
     -e DATABASE_NAME=strapi \
     -e DATABASE_USERNAME=... \
     -e DATABASE_PASSWORD=... \
     -e STRAPI_URL=https://your-strapi-domain.com \
     -e ADMIN_JWT_SECRET=... \
     -e API_TOKEN_SALT=... \
     -e APP_KEYS=... \
     -v strapi-uploads:/app/public/uploads \
     -v strapi-tmp:/app/.tmp \
     strapi-app
   ```

5. **Reverse proxy:** Put Nginx (or Caddy) in front of the container, terminate SSL (e.g. Let’s Encrypt), and proxy to `http://127.0.0.1:1337`.

6. **First run:** Open `https://your-strapi-domain.com/admin` and create the first admin user.

### 1.3 Option B — Deploy on Render

1. Create a **Web Service** and connect your repo.
2. **Root directory:** `strapi`.
3. **Build command:** `npm install && npm run build`.
4. **Start command:** `npm run start`.
5. Add a **PostgreSQL** database (Render or external) and set `DATABASE_*` in the service’s **Environment**.
6. Set all other env vars (e.g. `STRAPI_URL=https://your-app.onrender.com`, `APP_KEYS`, `ADMIN_JWT_SECRET`, etc.).
7. **Persistent disk (optional):** Attach a disk and set `VOLUME_PATH` or symlink `public/uploads` to it so uploads survive deploys.

### 1.4 Option C — Deploy on Railway

1. New project → **Deploy from GitHub** (select this repo).
2. Add **PostgreSQL** in Railway.
3. Add a **Service** for Strapi: set **Root Directory** to `strapi`, **Build** to `npm install && npm run build`, **Start** to `npm run start`.
4. Link the Postgres service and set `DATABASE_*` from Railway’s variables.
5. Set `STRAPI_URL` to the generated Railway URL (e.g. `https://your-app.railway.app`) and all security env vars.
6. Redeploy. Open `https://your-app.railway.app/admin` and create the admin user.

### 1.5 Uploads and media

- **Docker:** Use a volume for `/app/public/uploads` (and optionally `/app/.tmp`) so files persist across restarts.
- **Render / Railway / similar:** Use a persistent disk or an object storage (e.g. S3) with a Strapi upload provider plugin so media is not lost on redeploy.

---

## 2. Deploy Next.js (frontend)

### 2.1 Production environment variable

Set this in your hosting dashboard (or server env):

```env
NEXT_PUBLIC_STRAPI_API_URL=https://your-strapi-domain.com
```

Use your **live Strapi URL** (HTTPS, no trailing slash). The frontend will call this for all API requests.

### 2.2 Option A — Vercel (recommended for Next.js)

1. Import the repo in [Vercel](https://vercel.com).
2. **Root Directory:** leave default or set to repo root (Vercel will detect `frontend` if it’s the only Next.js app, or set **Root Directory** to `frontend`).
3. If the app lives in **`frontend/`**, set **Root Directory** to `frontend`.
4. **Environment variables:** Add `NEXT_PUBLIC_STRAPI_API_URL` = `https://your-strapi-domain.com`.
5. Deploy. Vercel runs `npm run build` and serves the app with ISR.

**Custom domain:** In Vercel, add your domain and follow the DNS instructions.

### 2.3 Option B — Netlify

1. Connect the repo in [Netlify](https://netlify.com).
2. **Base directory:** `frontend`.
3. **Build command:** `npm run build`.
4. **Publish directory:** `frontend/.next` — **no**; Netlify should use the Next.js runtime. Use **“Next.js”** as the framework (Netlify will set the correct build/publish settings).
5. Add `NEXT_PUBLIC_STRAPI_API_URL` in **Site settings → Environment variables**.
6. Deploy.

### 2.4 Option C — Node server (VPS, PM2, etc.)

1. On the server, clone the repo and build:

   ```bash
   cd frontend
   npm ci
   npm run build
   ```

2. Set `NEXT_PUBLIC_STRAPI_API_URL` (and any other env vars) in the environment or `.env.production`.

3. Start the app:

   ```bash
   npm run start
   ```

   Or use **PM2**:

   ```bash
   pm2 start npm --name "frontend" -- start
   ```

4. Put Nginx (or Caddy) in front, terminate SSL, and proxy to the Node process (e.g. port 3000).

---

## 3. After deployment

### 3.1 Strapi

- Open `https://your-strapi-domain.com/admin` and log in.
- **Settings → Users & Permissions → Roles → Public:** Ensure **find** / **findOne** (and other needed actions) are enabled for the content-types the frontend uses.
- If you use a **custom domain** for Strapi, set `STRAPI_URL` and `ADMIN_URL` to that domain.

### 3.2 Next.js

- Open your frontend URL and confirm the homepage and key pages load.
- Check that images and links point to the correct Strapi URL (via `NEXT_PUBLIC_STRAPI_API_URL`).
- In **Next.js config**, `images.remotePatterns` should allow your Strapi domain so `next/image` works for Strapi media.

### 3.3 CORS (if the frontend domain is different from Strapi)

If the browser blocks requests (CORS errors), in Strapi **`config/middlewares.js`** under `strapi::cors` you can restrict origins:

```js
'strapi::cors': {
  config: {
    origin: ['https://your-frontend-domain.com', 'http://localhost:3000'],
  },
},
```

Adjust origins for production and local dev.

---

## 4. Checklist

| Item | Strapi | Next.js |
|------|--------|---------|
| Env vars | `DATABASE_*`, `STRAPI_URL`, `APP_KEYS`, `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET` | `NEXT_PUBLIC_STRAPI_API_URL` |
| HTTPS | Use HTTPS for `STRAPI_URL` and admin | Use HTTPS for the site |
| Admin user | Create first user at `/admin` after first deploy | — |
| Public API | Enable find/findOne for Public role on needed APIs | — |
| Uploads | Persistent volume or S3 (or similar) | — |
| Build | `npm run build` then `npm run start` (or Docker) | `npm run build` then `npm run start` or host’s auto-build |

---

## 5. Optional: same-domain setup

To serve Strapi and Next.js under one domain (e.g. `https://example.com` for the site and `https://example.com/api` for Strapi):

- Put a reverse proxy (Nginx/Caddy) in front.
- Proxy `/api` and `/admin` (and `/uploads`) to the Strapi process.
- Proxy everything else to the Next.js app (or to a static export/CDN).
- Set `STRAPI_URL=https://example.com` and `NEXT_PUBLIC_STRAPI_API_URL=https://example.com` so the frontend calls the same origin.

This reduces CORS and cookie considerations if you add authenticated or cookie-based features later.

---

For local development only, use **`docs/LOCAL_SETUP.md`**.
