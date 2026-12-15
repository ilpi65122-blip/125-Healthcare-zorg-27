# Zorginstellingen Service: public website (apps/website)

Presentation website and portal front door, in English and Dutch. Built with Astro (static by default, Node adapter for the three form pages), plain CSS with the design tokens from the context pack, self-hosted fonts and no third-party requests.

Structure and interaction mirror the reference site (glass pill header, full-bleed illustrated scroll story, "Illustration" labels, scroll-linked marker); colours, type and copy are our own (docs in the project context pack: `zorg27-portal-context.zip`).

## Run

```bash
npm install
npm run dev          # http://localhost:4321/en/
npm run check        # astro check (TypeScript strict)
npm run build && npm start   # production server (HOST / PORT env vars)
npm run check:legal  # deploy gate: fails while TODO(legal) remains
```

Copy `.env.example` to `.env`. `CRM_ADAPTER=dev-file` writes submissions to `./.data/*.jsonl` (gitignored, local only).

## GitHub Pages preview

`.github/workflows/pages.yml` publishes a fully static preview to
https://ilpi65122-blip.github.io/125-Healthcare-zorg-27/ on every push to `main` (or by hand from the Actions tab).
One-time setup: repo Settings > Pages > Source: **GitHub Actions**.

GitHub Pages cannot run server code, so in the preview the three forms are shown but switched off, with a notice and the contact email. Build it locally with `npm run build:pages`.

## Where things live

| What | Where |
| --- | --- |
| Brand name, contact details | `src/data/site.ts` |
| Quality / licence claims (all `false` until confirmed) | `src/data/claims.ts` |
| Regions (empty until decided) | `src/data/regions.ts` |
| Team | `src/data/team.ts` |
| Home copy and UI strings (EN, NL) | `src/i18n/ui.ts`, `src/i18n/forms.ts` |
| Page copy | `src/content/pages/{en,nl}/*.md` |
| Home sections (doc 03 order) | `src/components/home/*.astro` |
| Illustrations (inline SVG) | `src/components/illustrations/` |
| Forms: validation, spam check, flow | `src/lib/forms/` |
| CRM adapter (dev-file, email, crm) | `src/lib/crm/` |
| Portal role model (shell only) | `src/lib/portal/roles.ts` |

## Open items before launch

- `TODO(nl-translation)`: Dutch care and legal copy, by a native speaker (UI labels are already Dutch).
- `TODO(legal)`: privacy statement, complaints procedure, imprint. The `legal-gate` CI job on `main` stays red until done (`npm run check:legal` locally).
- `TODO(content)`: contact details, domain, referral response time, languages offered, PGB steps check.
- `TODO(George: choose store)`: EU-hosted store and mail provider for the `email` adapter.
- Security headers are set by middleware on server-rendered pages. Configure the same headers at the host / reverse proxy for static files (values in `src/middleware.ts`).
