# Fear & Hunger TTRPG: unofficial companion site

A small website for the **Fear & Hunger Unofficial TTRPG**. It is a friendlier front door to the
game: what it is, where to get it, its art, and what's coming next.

**The itch.io page stays the game's home.** The Downloads page offers the files directly and links
to itch.io on every card, and there are no comments here: discussion stays on itch.io and Discord.

The site has four pages:

| Page | What's on it | Where its content lives |
| --- | --- | --- |
| **Home** | Title, introduction, cover art, links to itch.io, Discord, Patreon, Bluesky and the Portuguese translation | `src/content/pages/home.md` |
| **Downloads** | One card per file, with a download button and a button to itch.io | `src/data/downloads.yaml` |
| **Gallery** | A grid of artwork | `src/data/gallery.yaml` and the pictures in `src/assets/gallery/` |
| **Status** | What's released, in progress and planned | `src/data/status.yaml` |

First-time visitors see a short content warning. Every page has a footer saying the site is an
unofficial fan project.

> **Placeholder content.** This is a first version: the introduction, the card descriptions and the
> Status page's entries tagged "Example" are filler, and the gallery has empty frames where art goes.
> The Downloads and Gallery pages show a small "Placeholder" notice until you replace them (see below).

---

## How editing works

You can change everything below **in your web browser, on GitHub**. Nothing to install.

1. Open the file on GitHub (click through the folders, e.g. `src` → `data` → `status.yaml`).
2. Click the **pencil icon** (✏️ "Edit this file") at the top right of the file.
3. Make your change.
4. Click **Commit changes…**, write a few words about what you changed, and click
   **Commit changes** again.

**What happens next:** GitHub rebuilds the website automatically. After about **two minutes** the
change is live. You can watch it in the **Actions** tab: a yellow dot means it's building, a green
tick means it's done.

**If you make a mistake, the site doesn't break.** The build stops, the website keeps showing the
last working version, and GitHub emails you. Open the **Actions** tab, click the run with the red
✗, then **build**, then the **Build the site** step: a message near the bottom names the file and
the problem. Fix it the same way and commit again.

### Two kinds of file

- **`.md` files (Markdown)** are ordinary text. Leave an **empty line between paragraphs**.
  `*single stars*` make *italics*, `**double stars**` make **bold**, and a link is written
  `[the words](https://example.com)`.
- **`.yaml` files** are lists. They're picky about spacing: each entry starts with `- id:`, the
  lines under it start with **exactly two spaces**, and there's always a **space after the colon**.
  The Status guide below explains this step by step, and the same rules apply to every `.yaml` file.

The part of a `.md` file between the two `---` lines at the top is its **settings** (title,
tagline, and so on), written the same way as a `.yaml` file. Lines starting with `#` there are
notes for you and never appear on the site.

---

## Common tasks

### Change the home page text

Edit `src/content/pages/home.md`. The settings at the top hold the title and the line under it; the
text below the second `---` is the introduction.

When the introduction is your own, change `placeholder: true` to `placeholder: false` to remove the
"Placeholder text" notice.

### Change a link (itch.io, Discord, Patreon, Bluesky, translation)

Edit `src/data/links.yaml` and change the `url:` line. The links appear in the footer and on the
home page in the order they're written in the file. Please don't remove the `itch` and `discord`
entries: the download buttons and the "Discuss" boxes use them.

### Update the Downloads cards

Edit `src/data/downloads.yaml`. Each card has a `title`, a `kind` (the small label above the
title), a `description`, and optionally a `format` and `size` (shown as "PDF · 23.7 MB"). Cards
appear in the same order as in the file.

Every button goes to the itch.io page. To send one card somewhere else (a specific itch.io file
page, for example), add a line `url: https://…` to that card.

When the descriptions are your own, remove the `placeholder: true` lines (or set them to `false`).

### Swap in your art

All of your pictures go in one folder: **`src/assets/gallery/`**.

**To upload a picture:** open that folder on GitHub, click **Add file** → **Upload files**, drag
the image in, and commit. JPG, PNG, WebP and AVIF all work. Upload the best quality you have: the
site makes small, fast versions automatically, and visitors can click a picture to see it full
size. Use simple file names without spaces, like `lantern-bearer.jpg`.

**Gallery:** in `src/data/gallery.yaml`, add `image: lantern-bearer.jpg` to an entry (the exact
file name, capitals included) and change its `alt:` to a short description of the picture, for
people who use screen readers. `caption:` is the small line under the picture (optional). Entries
without an `image:` line show an empty frame; delete those you don't need.

**Home page cover:** in `src/content/pages/home.md`, remove the `#` at the start of the `cover:`
and `coverAlt:` lines and fill them in:

```yaml
cover: lantern-bearer.jpg
coverAlt: A figure holding a lantern at the top of a stone stair.
```

### Update the Status page

Edit `src/data/status.yaml`. There's a full step-by-step guide, including what each error message
means: **[docs/editing-the-status-page.md](docs/editing-the-status-page.md)**.

### Add a new page

Any Markdown file you create in **`src/content/pages/`** becomes a page of its own. For example,
`faq.md` becomes `/faq/`.

1. Open `src/content/pages/` and click **Add file** → **Create new file**.
2. Name it, e.g. `faq.md` (lowercase, dashes instead of spaces).
3. Start it with settings, then write the page:

   ```markdown
   ---
   title: Frequently asked questions
   tagline: Short answers to the things people ask most.
   menu: true
   ---

   ## Do I need to have played the video game?

   No. Everything you need is in the rulebook.
   ```

`menu: true` adds the page to the main menu at the top (leave it out to keep the page unlisted).
With several extra pages, `menuOrder: 1`, `menuOrder: 2`, … sets their order. A few names are
taken by the built-in pages (`downloads`, `gallery`, `status`, …); if you pick one, the build stops
and tells you to rename the file.

To link to it from another page, write the address from the site's root: `[FAQ](/faq/)`.

### Files hosted on the site

The rulebook, The Dark Souls, the Traits Book and the character sheets are stored in
**`public/files/`**, and their cards have a `file:` line naming them. Those cards show a
**Download** button plus a smaller itch.io button. Cards without a `file:` line (like the art pack)
link to itch.io only.

**To update a file**, for example after a new version of the rulebook:

1. Open the folder **`public`** → **`files`** and click **Add file** → **Upload files**.
2. Upload the new file with **exactly the same name** as the old one, so it replaces it. Then
   update `size:` on its card in `src/data/downloads.yaml`.

**To host a new file**, upload it the same way and add `file: the-file-name.pdf` to its card (the
exact file name, no spaces). If a `file:` line names a file that isn't there, the build stops and
says which one.

Keep in mind:

- Anything in this repository is **public**, including old versions of files you later delete.
- Uploading in the browser works for files up to **25 MB**. Bigger files need Git on a computer.
- Large files make the repository slower to work with.

---

## Changing the look

Colours, fonts and spacing are in `src/styles/tokens.css`, with notes on which colours are safe for
text. The fonts are **IM Fell English** (headings) and **Source Serif 4** (body text), both under
the SIL Open Font License and served from the site itself, not from Google.

---

## The website's address and moving the repository

The site lives on **GitHub Pages**, which is free for public repositories. Its address follows the
repository: `https://<owner>.github.io/<repository-name>/`.

Nothing in the code names an owner or a repository, so the site keeps working after the repository
is transferred or renamed. The only setting it needs is under **Settings** → **Pages** →
**Build and deployment** → **Source: GitHub Actions**. If that ever gets switched off (making the
repository private does this), turn it back on, then open **Actions** → **Deploy to GitHub Pages**
→ **Run workflow** to publish again.

A custom domain (your own web address) can be added in the same Pages settings later;
the site adapts on its own.

---

## License

There is **no license file yet**: choosing one is up to the game's creator. Until then, normal
copyright applies to everything here. The fonts keep their own open licenses.

---

## For developers

Built with [Astro](https://astro.build) as a static site: no server, no database, no tracking.
Conventions and project structure are in [CONTRIBUTING.md](CONTRIBUTING.md).

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # type-check and build into dist/
```

Requires Node.js 22.23.4 or newer.
