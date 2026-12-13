# EINORT ERP landing page

The public page for EINORT ERP: pre-rendered HTML in French (`/fr/`) and English (`/en/`);
`/` redirects to French. Live at https://landing-page-einort-commerce.vercel.app.

- Text: `src/content.ts` (French and English must have the same sections; a test checks it).
- Prices: `src/plans.ts` (whole FCFA; a year costs ten months).
- Addresses: `src/links.ts`; override with `SITE_URL`, `DEMO_URL`, `SIGN_IN_URL` at build time.
- Role menus: `src/erp-menu.ts`, taken from the ERP's own menu and permissions.
- Look and motion: `static/assets/site.css`, `static/assets/js/site.js`; rules in `DESIGN.md`.
- Screenshots: `static/assets/shots/` are real captures of the EINORT ERP demo.

## Commands

Node 22.6 or later (the build runs TypeScript directly).

```bash
npm ci
npm test
npm run typecheck
npm run build      # writes dist/
```

## Deploying on Vercel

Framework: Other. Node.js 22.x. Install `npm ci`, build `npm run build`, output `dist`
(already set in `vercel.json`, with the security headers).

## Where the code comes from

This page is maintained in the `Einort-ERP` repository (`apps/site`). Two checks that compare
the role menus with the ERP's own navigation and permissions run there, because that code
does not live here.
