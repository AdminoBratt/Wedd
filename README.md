# Sigge Bratt Event

A one-page marketing site for a Stockholm wedding and corporate event planner, built with Next.js and exported as a fully static site. The page is in Swedish. Its one job is to get visitors to **call or email**, so there are no forms, and the phone and email stay one tap away at every scroll position.

> **Live demo:** https://ubiquitous-gumption-53926f.netlify.app/
>
> <!-- ![Screenshot](docs/screenshot.png) -->

The business name, contacts and copy are placeholders. The site is built so that a real client could take it over by editing one content file and uploading their own photos.

## Highlights

- **Static export, no server.** Next.js App Router with `output: 'export'`. The build is plain HTML/CSS/JS that Netlify can host for free.
- **Content separated from markup.** All copy, contact details and metadata live in [`content/site.ts`](content/site.ts), so a new client means one file to edit, not a hunt through components.
- **A photo admin that non-developers can use.** The portfolio is managed at `/admin` with [Decap CMS](https://decapcms.org/), signed in through GitHub. Saving commits to `main`, and Netlify rebuilds the site automatically. No database and no backend.
- **Image pipeline at build time.** [`scripts/gallery.mjs`](scripts/gallery.mjs) reads the CMS data, resizes uploads with `sharp` and generates `srcset` data before every `dev` and `build`.
- **Mobile-first and accessible.** Most visitors will tap the phone number on a phone, so layout, tap targets, skip link, landmarks and `lang="sv"` were all planned with that in mind.
- **Visual checks with Playwright.** `npm run shots` serves the export and takes full-page screenshots at four viewport sizes (1440, 1024, 768, 390 px) so layout regressions are easy to catch.
- **Brief-driven.** [`BRIEF.md`](BRIEF.md) sets the audience, tone, sections and call to action, and every design decision traces back to it.

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Plain CSS with design tokens (no Tailwind or UI library) |
| CMS | Decap CMS with a GitHub backend |
| Images | sharp (build-time resizing, responsive `srcset`) |
| Testing | Playwright screenshots |
| Hosting | Netlify (static) |

## Page structure

Header with a sticky call/email button → Hero → Services (weddings and corporate) → Process → Portfolio → About → FAQ → Contact → Footer.

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
npm run shots    # screenshots of out/ into shots/
```

To edit the gallery locally without GitHub sign-in:

```bash
npx decap-server   # in one terminal
npm run dev        # in another, then open http://localhost:3000/admin/
```

## Project structure

```
app/              layout, page and global CSS
components/       Header, Footer, gallery dialog
  sections/       Hero, Services, Process, Portfolio, About, Faq
content/
  site.ts         all copy and contact details
  gallery.json    portfolio photos (edited through /admin)
public/admin/     Decap CMS config
scripts/          gallery image pipeline, Playwright screenshots
```

## What I'd do next

- Swap in the real business name, contacts, copy and photos.
- Add Lighthouse and accessibility checks (for example axe) to CI.

---

Built by [Sigge Bratt](https://github.com/AdminoBratt).
