# Contributing

Conventions for anyone changing this site's code. For content edits (text, links, art, status),
the [README](README.md) is the guide.

## What this site is, and what it must stay

An unofficial companion site for the fan-made **Fear & Hunger Unofficial TTRPG**. It points people
to the game; it does not replace the creator's itch.io page.

These are fixed. Changes that break them need the creator's explicit agreement:

- **Unofficial and clearly labelled.** The footer disclaimer (unofficial, not affiliated with the
  original game or its creator, game content © the TTRPG's creator) stays on every page.
- **No official Fear & Hunger assets.** No logo, sprites, screenshots or art from the original video
  game, and no fonts or imagery imitating its branding. Atmosphere comes from this site's own
  typography, colour, texture and layout. Art on the site is the TTRPG creator's own.
- **The creator's files are hers.** Download cards link to itch.io. A file is hosted here
  (`public/files/` + a `file:` line) only if the creator chooses to.
- **Discussion stays on itch.io and Discord.** No comment system; every content page ends with the
  "Discuss" box (`DiscussLinks`).
- **Content warning** on first visit (see below). Keep it plain and respectful; no age gate.
- **Free and private to run.** Static output on GitHub Pages. No backend, no paid services, no
  analytics, trackers, cookies or third-party embeds, and no fonts or scripts from other domains.
- **Editable without code.** Anything the creator is likely to change lives in a Markdown or YAML
  file with a schema and a plain-language error message, not in a component.

## Structure

```
astro.config.mjs            site/base from env, Markdown pipeline, redirects for removed pages
.github/workflows/deploy.yml  build + deploy to Pages on push to main
docs/                       guides for the creator (plain language)
public/                     copied as-is (favicon, optional hosted files in public/files/)
src/
  content.config.ts         every collection and its schema (zod)
  content/pages/            Markdown pages: home.md is the home page; any other file becomes /<name>/
  data/                     YAML lists: links, downloads, gallery, status
  assets/gallery/           all of the creator's art (gallery + home cover), optimised at build
  components/               Header, Footer, ContentWarning, DiscussLinks, ArtSlot, ExternalLink, Ornament
  layouts/Base.astro        <head>, fonts, styles, header/footer, content warning
  lib/                      helpers: url (base path), links, data (file order), images, yaml-loader
  pages/                    index, downloads, gallery, status, [page] (Markdown pages), 404
  plugins/                  rehype plugin making root-relative Markdown links respect the base path
  styles/                   tokens.css (design tokens), base.css, components.css, prose.css
```

## Conventions

### Base path and URLs

The site is served from a sub-path on GitHub Pages (`/<repo>/`) and must keep working after a
transfer, rename or custom domain without code changes.

- `site` and `base` come only from `SITE_URL` and `BASE_PATH`, which the deploy workflow reads from
  the repository's Pages settings (`actions/configure-pages`). Never hardcode a user, repo or domain.
- Every internal link and asset URL in components goes through `withBase()` (`src/lib/url.ts`).
  Images go through `astro:assets`, which handles the base itself.
- Markdown content links are written from the root (`[Downloads](/downloads/)`);
  `rehype-base-links` adds the base at build time.
- Astro's `redirects` do **not** prefix the base on their targets: add it yourself (see
  `astro.config.mjs`).

### Content and data

- YAML files in `src/data/` load through `yamlFile()` (`src/lib/yaml-loader.ts`), not Astro's
  `file()` loader. It fails the build on syntax errors and duplicate ids (the built-in loader only
  warns and publishes an empty or partial page) and adds a `position` field so pages can keep the
  file's order (`inOrder()` in `src/lib/data.ts`).
- Every field gets a schema in `content.config.ts`. Errors a non-developer may hit should say what
  to fix in plain words (custom zod messages, or a thrown `Error` naming the file and field).
- Comments at the top of each data file explain its format. Keep them accurate when changing a
  schema, along with the README and `docs/`.
- Placeholder content is always flagged (`placeholder: true`, `example: true`, empty `ArtSlot`
  frames) and shows a visible notice. Placeholder text is original; never copy the creator's text
  or rules in without permission.
- Dates in YAML are calendar dates: format them with `timeZone: 'UTC'`, or they shift by a day.
- Code shared with `getStaticPaths` must live inside it: Astro runs that function in isolation, so
  it can't see the page's other top-level constants.

### Styling

- Plain CSS with custom properties; no framework. Tokens live in `src/styles/tokens.css`;
  component-specific styles in the component's `<style>` block.
- Fonts are self-hosted from `@fontsource` packages (SIL OFL): IM Fell English / IM Fell English SC
  for display, Source Serif 4 (variable) for body text. Only open-licensed fonts.
- Ornament stays restrained: the grain overlay, the `Ornament` divider, blood-coloured rules.

### Accessibility

- Text meets WCAG AA contrast. The ratios for every text colour are noted in `tokens.css`;
  `--blood` (about 2:1) is decoration only, never text. Check new colour pairs before using them.
- Visible focus on everything interactive (`:focus-visible` uses `--focus`); a skip link on every
  page. Buttons and menu links are at least 44px tall; no target smaller than 24px.
- Meaning never relies on colour alone (e.g. status marks differ in shape too).
- Animation only inside `@media (prefers-reduced-motion: no-preference)`.
- Body text stays within `--measure` (68ch).
- Images need `alt` text (the schema requires it); outside links use `ExternalLink`, which marks
  them for screen readers.

### Content warning

`ContentWarning.astro` plus a short inline script at the top of `<head>` in `Base.astro`:

- The head script adds `cw-pending` to `<html>` before first paint unless the visitor already
  continued, so returning visitors never see a flash. Storage access is always wrapped in
  `try/catch` (localStorage, then sessionStorage).
- It's a native modal `<dialog>`. Any way of closing it (button or Escape) counts as dismissal and
  reveals the page. Don't block Escape: browsers ignore that without prior user interaction, and
  the page would stay hidden behind a closed dialog.
- Without JavaScript nothing blocks the page; the footer carries a one-line warning.

### Performance

- No client-side framework; the only client JS is the content warning.
- Gallery images are resized to WebP at several widths and lazy-loaded; the full-size link uses a
  2000px WebP, not the original upload.

## Working locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + astro build -> dist/
```

Node.js 22.23.4 or newer. To test a project-pages base path locally:

```sh
BASE_PATH=/some-repo SITE_URL=https://example.github.io npm run build
npm run preview
```

## Before merging

- `npm run build` passes: zero type errors, all pages built.
- Build once with a non-root `BASE_PATH` and check that internal links, CSS, fonts, images and the
  favicon all carry the prefix.
- Check the changed pages at 360px wide, by keyboard only, and with reduced motion on.
- New text colours meet AA contrast.
- Keep files under ~500 lines.
- Don't commit build output, dependencies, `.env` files or local editor or tool state.
