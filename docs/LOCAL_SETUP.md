# Local setup guide

Step-by-step instructions to run **Strapi (CMS)** and **Next.js (frontend)** on your machine for development.

---

## Prerequisites

- **Node.js 18.x or 20.x** ([nodejs.org](https://nodejs.org)) — **Do not use Node 22+ or 25** for Strapi; the SQLite driver (`better-sqlite3`) does not build on newer Node/V8. The `strapi/` folder has a `.node-version` set to `20`; if you use `mise`, `nvm`, or `fnm`, run `mise use node@20` (or equivalent) in `strapi/` so installs use Node 20.
- **npm** (comes with Node)
- **Git**
- **Docker & Docker Compose** (optional; only if you want to run PostgreSQL in Docker)

---

## 1. Clone and open the project

```bash
git clone <repository-url> Educational-Consultancy-CMS
cd Educational-Consultancy-CMS
```

---

## 2. Strapi backend (CMS)

### 2.1 Install dependencies

```bash
cd strapi
npm install
```

### 2.2 Environment file

Copy the example env file and edit it:

```bash
cp ENV_EXAMPLE.txt .env
```

Open `.env` and set at least:

- **Database** (choose one option below)
- **Security** (see 2.3)

### 2.3 Choose database: SQLite (easiest) or PostgreSQL

**Option A — SQLite (no Docker, good for quick local dev)**

In `.env`:

```env
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

Then create the folder and run:

```bash
mkdir -p .tmp
npm run develop
```

**Option B — PostgreSQL with Docker**

1. In `.env` keep (or set):

```env
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
DATABASE_SSL=false
```

2. Start PostgreSQL:

```bash
docker-compose up -d
```

3. Wait a few seconds for the database to be ready, then start Strapi:

```bash
npm run develop
```

**Option C — PostgreSQL already installed on your machine**

Use the same variables as Option B and set `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` to match your local Postgres. Then:

```bash
npm run develop
```

### 2.4 Security (required for first run)

In `.env`, you can keep the placeholder values for **local only**:

```env
APP_KEYS=key1,key2
ADMIN_JWT_SECRET=change-me
API_TOKEN_SALT=change-me
TRANSFER_TOKEN_SALT=change-me
JWT_SECRET=change-me
```

For production, use strong random secrets (see `strapi/SECURITY.md`).

### 2.5 First run and admin user

1. Open **http://localhost:1337/admin** in your browser.
2. On first run, Strapi will ask you to **create the first admin user** (email + password). Create it and log in.
3. The project already has content-types and components in code; Strapi will create the database tables on first start.

### 2.6 Public API (for the frontend)

- Go to **Settings → Users & Permissions → Roles → Public**.
- Enable **find** and **findOne** (and any other read actions) for the content-types your frontend needs (e.g. **Page**, **Global-settings**, **Service**, **University**, **Blog-post**, **Testimonial**, **Faq**, **Location**, **Category**, **Tag**, **Team-member**, **Program**).
- Save. The Next.js app will then be able to call `http://localhost:1337/api/*` without authentication.

---

## 3. Next.js frontend

### 3.1 Install dependencies

From the **project root**:

```bash
cd frontend
npm install
```

### 3.2 Environment file

```bash
cp ENV_EXAMPLE.txt .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337
```

Use no trailing slash. If Strapi runs on another port or host, change the URL accordingly.

### 3.3 Run the frontend

```bash
npm run dev
```

- Open **http://localhost:3000** in your browser.
- The site will load content from Strapi. If Strapi is not running or the URL is wrong, the layout may be empty or show fallbacks.

---

## 4. Verify local setup

| Step | What to check |
|------|----------------|
| Strapi | http://localhost:1337/admin — you can log in and see the admin panel. |
| Strapi API | http://localhost:1337/api/pages — returns JSON (may be `{"data":[]}` if no pages yet). |
| Frontend | http://localhost:3000 — homepage loads; if you created a **Page** with slug `home` and sections, they should appear. |

---

## 5. Add sample content (optional)

1. **Global Settings** (Single Type)  
   Fill site name, logo, contact email, phone, social links, etc.

2. **Pages**  
   Create a **Page** with slug **`home`** and add sections in **page_sections** (e.g. Hero, Rich Text, Service Grid). Add more pages with slugs like `about-us`, `contact` if you use the catch-all route.

3. **Content for sections**  
   Create a few **Services**, **Universities** (with **Locations** and optionally **Programs**), **Testimonials**, **Team Members**, **Blog Posts**, **FAQs** so that the homepage and listing pages show data.

---

## 6. Troubleshooting

| Issue | What to try |
|-------|-------------|
| Strapi won’t start | Check `.env` and database: for SQLite, ensure `DATABASE_FILENAME` path is writable; for Postgres, ensure the DB exists and credentials are correct. |
| “Module not found” in Strapi | Run `npm install` in `strapi/` again; use Node 18 or 20. |
| Frontend shows empty or errors | Ensure Strapi is running and `NEXT_PUBLIC_STRAPI_API_URL` in `frontend/.env.local` is `http://localhost:1337`. Check browser console and Network tab for failed requests. |
| 403 on API | In Strapi, **Settings → Users & Permissions → Roles → Public** — enable **find** / **findOne** for the APIs the frontend uses. |
| Port already in use | Change `PORT` in Strapi `.env` (e.g. 1338) or the Next.js port (e.g. `npm run dev -- -p 3001`). Update `NEXT_PUBLIC_STRAPI_API_URL` if you change Strapi’s port. |

---

## 7. Useful commands

| Command | Where | Purpose |
|---------|--------|--------|
| `npm run develop` | `strapi/` | Start Strapi with auto-reload. |
| `npm run build` | `strapi/` | Build Strapi admin (e.g. before `npm run start`). |
| `npm run start` | `strapi/` | Start Strapi in production mode (after build). |
| `npm run dev` | `frontend/` | Start Next.js dev server. |
| `npm run build` | `frontend/` | Build Next.js for production. |
| `npm run start` | `frontend/` | Start Next.js production server (after build). |
| `docker-compose up -d` | `strapi/` | Start PostgreSQL in the background. |
| `docker-compose down` | `strapi/` | Stop PostgreSQL. |

Once this works, you can follow **`docs/DEPLOYMENT.md`** when you’re ready to deploy to the web.
