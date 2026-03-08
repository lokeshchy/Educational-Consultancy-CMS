# Achievement Education and Visa Services — Full-Stack Website

This repository contains the **Strapi (Headless CMS)** backend and **Next.js** frontend for the Achievement Education and Visa Services website, with full dynamic section customization, client preview concepts, and premium UI elements.

## Repository structure

- **`strapi/`** — Strapi 4 backend (PostgreSQL, Docker-ready)
- **`frontend/`** — Next.js 14 frontend (TypeScript, Tailwind CSS, Framer Motion)

## Documentation

- **Local setup** — Step-by-step guide to run Strapi and Next.js on your machine: **[docs/LOCAL_SETUP.md](docs/LOCAL_SETUP.md)**
- **Deployment** — How to deploy Strapi and Next.js to the web (VPS, Docker, Render, Railway, Vercel, Netlify): **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**
- **Client preview** — Conceptual outline for live section preview in Strapi admin: **[docs/CLIENT_PREVIEW_STRAPI.md](docs/CLIENT_PREVIEW_STRAPI.md)**

## Quick start

### 1. Strapi backend

```bash
cd strapi
cp ENV_EXAMPLE.txt .env   # Edit .env with your values
npm install
```

**Option A: Local with SQLite (no Docker)**  
In `.env` set:
```env
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```
Then:
```bash
npm run develop
```

**Option B: Local with PostgreSQL (Docker)**  
```bash
docker-compose up -d
# Wait for Postgres to be healthy, then:
npm run develop
```

- Open **http://localhost:1337/admin**
- Create the first admin user
- In **Content-Type Builder**, the project already includes API and component schemas; if you created the project from scratch with the provided `src/` and `config/`, run Strapi once so it creates the DB tables

### 2. Next.js frontend

```bash
cd frontend
cp .env.local.example .env.local   # Set NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337
npm install
npm run dev
```

- Open **http://localhost:3000**

## Strapi content types (summary)

- **Collection types:** Location, University, Program, Service, Testimonial, Team Member, Blog Post, Category, Tag, FAQ, **Page**
- **Single type:** Global Settings
- **Page** has a **Dynamic Zone** `page_sections` with components: Hero, RichTextContent, MediaGallery, ServiceGrid, TestimonialCarousel, UniversityGrid, TeamMembers, FAQAccordion, CallToActionBlock, BlogPostsGrid, AnimatedStatistics, CustomCode, Timeline, ComparisonTable, RichTextWithImage

Each section component includes:
- **Conditional visibility:** `hidden` (boolean)
- **Per-section styling:** background_style, text colors, padding, animation_on_scroll, glassmorphism, neumorphism, etc.

## Frontend features

- **DynamicSectionRenderer** — Renders `page_sections`, skips `hidden` sections, applies colors/animations from Strapi
- **Media handling** — Images and videos via `MediaRenderer` (next/image and `<video>`)
- **Animations** — Framer Motion + react-intersection-observer for scroll-triggered effects
- **Filtering** — Universities list filtered by location and program (client-side)
- **SEO** — Meta title/description from Strapi on pages and collections

## Security (CMS)

The Strapi admin uses **JWT** for authentication (login at `/admin`). Session middleware (`strapi::session`) is also enabled for session/cookie handling. All secrets are configured via environment variables. See **`strapi/SECURITY.md`** for:

- What uses JWT vs session
- Required env vars: `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `APP_KEYS`
- Production checklist (strong secrets, HTTPS, CORS, roles)

## Deployment

For full deployment instructions (Strapi on VPS/Docker/Render/Railway, Next.js on Vercel/Netlify/Node), see **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

## Client preview (conceptual)

See **`docs/CLIENT_PREVIEW_STRAPI.md`** for an outline of how to add a **live section preview** inside the Strapi admin (custom field/plugin that embeds a small React app rendering the same section components as the Next.js frontend).

## Populating sample content

1. In Strapi admin, create **Global Settings** (site name, logo, contact email, phone).
2. Create **Pages** with slug `home`, `about-us`, `contact`, etc., and add **page_sections** (e.g. Hero, Rich Text, Service Grid).
3. Create **Locations**, **Universities**, **Programs**, **Services**, **Testimonials**, **Team Members**, **Blog Posts**, **FAQs** as needed.
4. For **Service Grid** and **University Grid** sections, link the relation to the desired Services/Universities or leave empty and rely on `display_limit` if you add a custom endpoint that returns “all” with a limit.

## License

MIT
