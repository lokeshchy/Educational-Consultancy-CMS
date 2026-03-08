# Client Preview — Strapi Admin Integration (Conceptual)

This document outlines how to add a **live visual preview** of Dynamic Zone sections inside the Strapi admin, so content managers see how a section will look on the site while editing.

## Goal

- In the Strapi admin, when editing a **Page** and a **page_sections** block (e.g. Hero, Service Grid), show a small live preview that uses the same (or similar) React components as the Next.js frontend.
- Preview updates as the user changes fields (e.g. heading, media, colors).

## Approach

### 1. Custom Strapi field / plugin

- **Option A — Custom field:**  
  Register a custom field type in Strapi 4 that wraps the existing Dynamic Zone (or a single component). The field’s admin UI would:
  - Render the usual Strapi inputs (or reuse the default DZ editor).
  - Mount a small **React app** in an iframe or a dedicated div that:
    - Receives the current section JSON (and maybe global styles) via `postMessage` or props (if same origin).
    - Renders the section using the **same** section components as the Next.js app (or a shared package).

- **Option B — Custom plugin:**  
  Create a Strapi plugin that adds a “Preview” tab or panel next to the content. That panel loads an iframe whose URL is your Next.js preview route (see below), with the current section data passed as query params or in the hash (or via a small preview API that reads draft from Strapi).

### 2. Preview URL (Next.js)

- Add a **preview route** in the Next.js app, e.g. `/api/preview-section` or `/preview?section=...` (with section payload in query or body).
- That route renders **only** the selected section (e.g. reusing `DynamicSectionRenderer` with a single-section array, or a dedicated “SectionPreview” wrapper).
- Strapi admin then embeds this URL in an iframe; when the user changes the section in the admin, the admin app either:
  - Sends the new section JSON to the iframe (e.g. `iframe.contentWindow.postMessage(sectionData)`), and the preview page listens and re-renders, or
  - Refreshes the iframe URL with updated query/hash so the Next.js preview page fetches the new data (or receives it server-side if you use a POST or signed token).

### 3. Strapi admin customisation (scaffolding)

- **Register a custom field** (e.g. in a plugin or in `src/admin/`):
  - In Strapi 4, you can extend the admin by adding a custom field in `src/admin/app.js` and registering it for the appropriate content type.
  - Example (conceptual): a field that renders an iframe with `src={previewUrl}` and, on change of the section in the form, updates the iframe (e.g. via `postMessage` or URL change).

- **Example `config/middlewares.js` / admin:**  
  No strict change required for a simple iframe preview; the iframe loads your Next.js origin. If the preview route is on the same origin as the admin (e.g. you proxy Next.js under the same domain as Strapi), you can pass data without CORS. Otherwise, use `postMessage` and ensure the preview page only accepts messages from your admin origin.

### 4. Next.js Draft Mode (full-page preview)

- For **full-page** draft preview (unpublished content), use Next.js **Draft Mode**:
  - In Strapi, configure a webhook or “Preview” button that redirects to e.g. `https://your-next.com/api/disable-draft?secret=...` or `https://your-next.com/api/enable-draft?secret=...&url=...`.
  - In Next.js, implement `getStaticProps` (or getServerSideProps) to read a draft token/cookie and, when enabled, fetch draft content from Strapi (e.g. with a token or Strapi’s draft API) and return it so the page renders the draft. This gives content managers a full-site preview of unpublished changes.

## Summary

- **Section-level preview in admin:** Custom Strapi field or plugin + iframe (or mounted React) that loads a Next.js preview route and passes section data (e.g. via `postMessage` or URL). The Next.js route renders one section with the same components as production.
- **Full-page draft preview:** Next.js Draft Mode + Strapi draft/Preview URL and optional webhook.
- **Security:** Restrict preview route by secret or auth; only accept `postMessage` from your admin origin; do not expose draft content publicly without auth.

This gives you a path to implement the “client preview” feature described in the project requirements while keeping the implementation under your control and consistent with your stack.
