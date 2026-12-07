# Editing the Status page

The Status page lists what is **released**, what is **in progress**, and what is **planned**.
Everything on it comes from one file: **`src/data/status.yaml`**. You never need to touch any
other file to change it.

You can do all of this in your web browser on GitHub. No software to install.

---

## Opening the file

1. Go to the repository on GitHub.
2. Click the folder **`src`**, then **`data`**, then the file **`status.yaml`**.
3. Click the **pencil icon** (✏️ "Edit this file") near the top right of the file.

You are now editing. Nothing changes on the website until you save (see
[Saving your changes](#saving-your-changes)).

---

## What an entry looks like

Each item on the page is one **entry**. Here is one:

```yaml
- id: traits-book
  name: Traits Book
  state: released
  updated: 2025-03-04
  note: The full list of traits.
```

Line by line:

| Line | What it does | Required? |
| --- | --- | --- |
| `- id:` | A short label for the entry, only used behind the scenes. Lowercase letters, numbers and dashes, no spaces. Every entry needs a **different** id. | Yes |
| `name:` | The title shown on the page. | Yes |
| `state:` | Which group it appears in. Must be exactly one of: `released`, `in-progress`, `planned`. | Yes |
| `version:` | A version number, shown as a small tag (e.g. `version: 1.2` shows **v1.2**). | No |
| `updated:` | The date of the last update, written **year-month-day**: `2025-03-04`. | No |
| `note:` | One or two sentences shown under the name. | No |
| `example:` | `true` shows an "Example" tag. Used for the made-up sample entries. | No |

If you don't need an optional line, leave it out completely.

---

## The three rules that matter

YAML (the format of this file) is picky about a few things. Follow these and it will always work:

1. **Each entry starts with a dash and a space:** `- id: something`
2. **Every other line of the entry starts with exactly two spaces.** Not a tab, not three spaces.
   Line them up with the `id` above them.
3. **There is a space after every colon:** `state: released`, not `state:released`.

If a note contains a colon (`:`) or starts with a quotation mark, wrap the whole note in double
quotes:

```yaml
  note: "Chapter 3: the descent, rewritten from scratch."
```

---

## Common tasks

### Move something from "in progress" to "released"

Find the entry and change its `state:` line:

```yaml
  state: in-progress
```

becomes

```yaml
  state: released
```

It's also a good moment to update the date: `updated: 2026-01-15` (use today's date).

### Add a new item

Copy an existing entry, paste it at the end of the file (or wherever you want it to appear; the
page keeps the same order as the file), leave an empty line before it, and change each line:

```yaml

- id: bestiary
  name: The Bestiary
  state: planned
  note: Creatures of the deep, with full stats.
```

Remember: the `id` must be different from every other entry.

### Remove an item

Delete all of its lines, from its `- id:` line down to the line just before the next `- id:`.

### Remove the sample entries

The site came with two made-up entries marked `example: true`. Delete both entries once you've
added your own. The "Example entries" notice disappears automatically.

### Change the order

Entries appear on the page in the same order as in the file, within each group. Cut an entire
entry and paste it higher or lower.

---

## Saving your changes

1. Click the green **Commit changes…** button (top right).
2. In the box that appears, write a short note about what you changed, like
   *"Traits Book is released"*.
3. Leave **"Commit directly to the main branch"** selected and click **Commit changes**.

The website rebuilds itself automatically. After **about two minutes** the Status page shows your
change. You may need to refresh the page in your browser.

---

## If something goes wrong

If the file has a mistake, the website **does not break**: it simply keeps showing the previous
version, and GitHub emails you that the build failed.

To find the mistake:

1. Open the **Actions** tab at the top of the repository.
2. Click the run with the red ✗ at the top of the list, then click **build**.
3. Open the step called **Build the site**. Near the bottom, a message in red names the problem.

Typical messages and what they mean:

| The message says… | What to fix |
| --- | --- |
| `state must be one of: released, in-progress, planned` | A `state:` line has a typo. Check the spelling, all lowercase, with a dash in `in-progress`. |
| `name: Required` | An entry is missing its `name:` line. |
| `status.yaml could not be read` … `at line 18` | A line has the wrong number of spaces, a tab, or a colon inside a note without quotes around it. Go to the line number in the message (GitHub shows line numbers on the left). |
| `two entries use the same id` | Two entries share the same `id`. Change one of them. |
| `has no "id:" line` | An entry's first line is missing or misspelled. It must be `- id: something`. |

Fix the line in the same way (pencil icon, edit, commit). The site rebuilds again automatically.

If you can't find the problem, you can always undo: open the **History** of `status.yaml`
(the clock icon on the file's page), open the last change that worked, and copy its contents back.
