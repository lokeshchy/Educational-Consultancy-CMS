# Strapi CMS — Security (JWT + Session)

## How the CMS is secured

### 1. **Admin panel (CMS login)**

- **Authentication:** **JWT (JSON Web Token)**
  - When you log in at `/admin`, Strapi issues a **JWT** signed with `ADMIN_JWT_SECRET`.
  - The token is stored in the browser (e.g. localStorage) and sent in the `Authorization` header for subsequent admin API calls.
- **Secrets:** Set in `config/admin.js`:
  - `auth.secret` → **`ADMIN_JWT_SECRET`** (required for signing/verifying admin JWTs).
  - `apiToken.salt` → **`API_TOKEN_SALT`** (used when creating API tokens from the admin “API Tokens” screen).
  - `transfer.token.salt` → **`TRANSFER_TOKEN_SALT`** (used for transfer tokens).

**Important:** In production, **never** use the default values. Generate strong secrets, e.g.:

```bash
openssl rand -base64 32
```

Use one output per env var (`ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`).

### 2. **Session middleware**

- **`strapi::session`** in `config/middlewares.js` enables **session** support (e.g. cookie-based session store).
- In Strapi 4, the **admin UI** relies primarily on **JWT** for auth; the session middleware is used for session-related features (e.g. session cookie, CSRF-related behavior depending on version).
- So the CMS uses **JWT for authentication** and **session middleware** for session/cookie handling where applicable.

### 3. **Public API (Next.js frontend)**

- By default, **content-types** can be configured in the admin under **Settings → Users & Permissions → Roles** (e.g. “Public” role) to allow **unauthenticated** read access to `/api/*` (e.g. pages, services, universities).
- For **server-to-server** or **authenticated** access from the frontend you can use:
  - **API Token** (created in Admin → Settings → API Tokens), sent as `Authorization: Bearer <token>`.
  - Or **Users & Permissions** plugin: end-users get a **JWT** via `/api/auth/local` (or other auth providers); that JWT is signed with **`JWT_SECRET`** (from env). Set `JWT_SECRET` in production if you use this.

### 4. **Summary table**

| Purpose              | Mechanism        | Env variable / config      |
|----------------------|------------------|----------------------------|
| Admin login          | **JWT**          | `ADMIN_JWT_SECRET`         |
| Admin session/cookie | **Session**      | `strapi::session` middleware |
| API Tokens (admin)   | Token generation | `API_TOKEN_SALT`           |
| Transfer tokens      | Token generation | `TRANSFER_TOKEN_SALT`      |
| Front-end user auth  | **JWT** (optional) | `JWT_SECRET`            |
| App keys             | General app crypto | `APP_KEYS`              |

## npm audit and Strapi 4

After `npm install`, **npm audit** may report many vulnerabilities (e.g. in `@casl/ability`, `koa`, `lodash`, `axios`, etc.). These come from **Strapi 4’s dependency tree**.

- **`npm audit fix`** (without `--force`) only applies safe, non‑breaking updates. Most reported issues will remain.
- **`npm audit fix --force`** would try to “fix” them by upgrading to **Strapi 5** and other major versions. That is a **breaking change**: Strapi 5 has a different structure, config, and APIs. Do **not** run `--force` unless you are planning a full migration to Strapi 5.

**Practical approach for Strapi 4:**

1. **Local development:** Accept that the audit will show vulnerabilities; many affect dev/build tooling or require specific conditions to exploit.
2. **Production:** Harden the deployment (see checklist below), put the admin behind auth and HTTPS, and restrict who can access the admin URL.
3. **Long term:** Plan a migration to Strapi 5 when you are ready; that will pick up newer, patched dependency versions.

## Checklist for production

1. Set **ADMIN_JWT_SECRET**, **API_TOKEN_SALT**, **TRANSFER_TOKEN_SALT**, **JWT_SECRET** (if using auth), and **APP_KEYS** to unique, random values (e.g. `openssl rand -base64 32`).
2. Use **HTTPS** for the Strapi URL (`STRAPI_URL`).
3. Restrict **CORS** in `config/middlewares.js` if needed (e.g. only your Next.js domain).
4. In **Users & Permissions → Roles**, allow only the endpoints the frontend needs for **Public** (or use an API Token and keep Public minimal).
5. Keep Strapi and dependencies updated for security fixes (e.g. JWT/session-related CVEs).
6. Do **not** run `npm audit fix --force`; it would upgrade to Strapi 5 and break this project.
