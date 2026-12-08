# patch.md — Knowlegify v2 → v3

A merge sheet for the v3 build: what changed, which files to drop in, and self-contained blocks you can paste straight into your original `readme.md`.

> **Status:** all assets below already exist at the paths shown, relative to the project root (`index.html` sits next to `styles.css`, `icons/` next to `manifest.json`, etc.). Nothing here requires a build step.
>
> When you share your original `readme.md`, the blocks marked **`PASTE BLOCK`** get merged into it in order; each block is written so it also works standalone if your section names differ.

---

## 1. File manifest

### New files (add to the repo)

| Path | Purpose |
|---|---|
| `i18n.js` | English + Hindi dictionaries (~250 keys), Hindi content overlays for 3 resources and 3 quizzes, achievement descriptions in Hindi. Loaded **before** `app.js`. |
| `manifest.json` | PWA manifest. Icons referenced from `icons/`. |
| `sw.js` | Service worker. Network-first for same-origin GETs, offline fallback to cached shell. Cache name `knowlegify-v3.0.0`. |
| `favicon.svg` | Green `>_` brand mark. Referenced from `<head>`. |
| `og-image.png` | 1200×630 social preview card (repo root, so `og:image` can be `og-image.png` or `<domain>/og-image.png`). |
| `icons/icon-192.png` | PWA icon 192×192. |
| `icons/icon-512.png` | PWA icon 512×512. |
| `icons/maskable-512.png` | Maskable icon (10% safe-zone padding baked in). |
| `tools/inline.py` | Bundles everything into `single-file.html` (`npm run build:inline`). |
| `tests/e2e.py` | 33-check end-to-end suite (Playwright + Chromium). |
| `single-file.html` | Optional generated artifact: whole app inlined, works from `file://`. Rebuild after edits. |

### Modified files

| Path | Change |
|---|---|
| `index.html` | Header restructured into `.site-header` (sticky wrapper) → `.topbar` (brand / actions) + `.tabs` nav. Added `langSel` (EN/हिं), OG/Twitter/theme-color meta, `manifest`, `favicon`, `i18n.js` script tag, third goal bar (`goalDueBar`), console hints, avatar menu items (`print`, `install`). **Removed the two Cloudflare-injected scripts** (beacon + challenge) — re-add only if you deploy behind that host and want them. |
| `styles.css` | All original rules kept. Appended: v3 components (notes, collections, review queue, heatmap columns, reader additions, language selector, print-reader/page modes). Existing rules edited: `.topbar` → split into `.site-header`/`.topbar`; `.sidebar,.rail` sticky offset now `top:var(--hh)`; sidebar width 236→248px + label truncation; `.tabs` order/wrap at ≤1160px; hist bars full width. |
| `app.js` | v2 code kept intact; state schema bumped v3 (with auto-migration from `kgx_state_v2`); new modules: i18n runtime, notes, highlights, collections, spaced repetition, citation styles, header-height sync, print modes, PWA hooks, console history/completion/`man`. |

---

## 2. Behavioural patch notes (review checklist)

### State / storage
- Key renamed `kgx_state_v2` → **`kgx_state_v3`**; `v:3`. On first load, an existing v2 save is read, upgraded and carried forward. Reset wipes both keys.
- New persisted fields: `lang`, `notes`, `hl` (highlights), `collections`, `review` (spaced repetition), `activity` (date → points, capped at 400 days), `citeStyle`.
- `S.daily.review` flags a completed review session today (daily objective line; **not** required for the objective bonus, so old saves aren't locked out).

### Command console (`app.js`)
- `↑/↓` command history (`navHist`), `Tab` completion (`completeCmd`) for: command names, `cite` styles, `theme`, `lang`, `quiz`, `man`, and card numbers for `open/read/like/save/note`.
- `man <command>` — per-command usage + examples (`CMDS` dictionary).
- New commands: `man`, `cite`, `review`, `note`, `focus`, `collections`, `print`, `lang`. Aliases: `go/cd`→`goto`, `find/grep`→`search`, `s/bookmark`→`save`, `list`→`ls`, `status`→`stats`, `quit`→`exit`, `o/r/l`. `cite <style> [n]` copies to clipboard.

### Reader
- Notes: textarea auto-saves 500 ms after typing, manual `save_note_`, `✎` flag on cards, **My research → My notes** tab.
- Highlights: select text inside abstract / findings / methods → `mouseup` captures it, rendered inline as `mark.hl`; click a highlight (inline or in list) to remove. Excluded regions: inputs, citation block, highlight list.
- Citations: APA / BibTeX / MLA / IEEE picker, preference stored in `S.citeStyle`, `cite` in console uses the same builder (`citeString`/`buildCitation`).
- Print: reader's `⎙ print` calls `doPrint()` → adds `print-reader` class → native print → removes class. `@media print` hides chrome, keeps notes (empty note box suppressed via `notes-sec.priempty`) and highlights. Avatar menu `print` prints the current page (`print-page` class).

### Collections
- Named ordered lists; add from any reader (`▤ add to collection`), manage in **My research → Collections**.
- Exports: `.md`, `.bib` (via BibTeX builder), `.json`. Share link encodes `{t, items:[{id,title,author,org,date}]}` as base64url in `#c=…`; opening it shows an import sheet and rewrites the URL with `history.replaceState`.

### Quizzes → spaced repetition
- Wrong answers enter `S.review[quizId][questionIndex]` with `due = today+1`, `stage 0`. Correct review answers advance stages `[1,3,7]`; item retires after **two** correct reviews. A miss resets to stage 0 / due tomorrow.
- Surfaces: `Review` button + banner on Quizzes, **My research → Review queue** tab (due + upcoming table), rail objective counter, console `review`.

### Gamification
- Review sessions pay `+10` per correct, `+25` perfect. Daily check-in `+20`, streak bonus unchanged.
- Fixed: `streak3` achievement now requires `S.streak.count >= 3` (previously fired on day 1).
- Heatmap: 26 weeks, Monday-aligned columns, future days ghosted; levels at 1/20/50/100 pts.

### i18n
- Runtime `t(key)` with `en` fallback; `S.lang` auto-detects `hi*` browser locales on first run.
- Toggles: top-bar select, Settings, console `lang hi|en`. Sets `<html lang>`.
- Content overlays (`KG_CONTENT_HI`) cover titles/abstracts for r1–r3 and quiz titles/descriptions for q1–q3; other abstracts intentionally stay English.
- Static page strings carry `data-i18n` / `data-i18n-ph` attributes; `translateStatic()` re-applies on change.

### PWA / print / assets
- `manifest.json` (standalone, shortcuts to explore/quizzes/review), three icons incl. maskable.
- `sw.js` registers only on `https:` or `localhost`/`127.0.0.1` — `file://` previews don't break.
- Install button handles `beforeinstallprompt`; iOS gets the Share → Add to Home Screen hint.
- `og:image` is relative in source; make it absolute on your domain before sharing widely.

---

## 3. README drop-in blocks

### PASTE BLOCK A — badges / header line (optional)

```markdown
**v3.0** · offline-first PWA · English / हिन्दी · zero build step
```

### PASTE BLOCK B — replace the “Project structure” / “Files” section

```markdown
## Project structure

```
knowlegify/
├── index.html          # shell: meta/OG, PWA links, header, console, modal
├── styles.css          # theme + components + print stylesheet
├── app.js              # router, state, gamification, console, reader, quizzes
├── i18n.js             # English/Hindi dictionaries + content overlays
├── manifest.json       # PWA manifest
├── sw.js               # service worker (offline shell)
├── favicon.svg         # brand favicon
├── og-image.png        # 1200×630 link-preview card
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── maskable-512.png
├── tools/
│   └── inline.py       # builds single-file.html
├── tests/
│   └── e2e.py          # 33-check end-to-end suite
└── single-file.html    # generated: everything inlined, works from file://
```

No framework, no bundler. Open `index.html`, or serve the folder to enable the service worker.
```

### PASTE BLOCK C — add a “What's new in v3” subsection under Features

```markdown
### v3 highlights

- **Console upgrades** — `↑/↓` history, `Tab` completion (commands, citation styles, card numbers), and `man <command>` pages. `cite bibtex 2` copies a citation without leaving the terminal.
- **Notes & highlights in the reader** — notes auto-save per resource; selecting text in the abstract, findings or methods turns it into an inline highlight you can remove with a click. Everything is listed in *My research* and included when you print.
- **Collections** — named, ordered reading lists ("thesis sources", "week 3 reading") with `.md`, `.bib` and `.json` export and shareable links.
- **Four citation styles** — APA (default), BibTeX, MLA, IEEE. The reader remembers your choice.
- **Spaced repetition** — missed quiz questions come back after 1, 3 and 7 days; two correct reviews retire a question. Surfaced as a review session, a dedicated tab, and a daily-objective line.
- **Activity heatmap** — GitHub-style 26-week grid on the leaderboard screen, driven by points earned per day.
- **Hindi interface** — full UI translation plus Hindi titles/abstracts for three resources, with an `EN/हिं` switch in the top bar. `<html lang>` is set correctly.
- **Print support** — the reader prints as a clean article (notes + highlights kept, controls dropped); the page prints without sidebar/rail/console.
- **PWA** — installable, offline-capable via a network-first service worker; icons and manifest included.
```

### PASTE BLOCK D — replace the keyboard / console reference

```markdown
## Keyboard shortcuts

| Key | Action |
|---|---|
| `1`–`5` | Home · Explore · My research · Quizzes · Leaderboard |
| `/` | Focus search |
| `` ` `` | Toggle command console |
| `b` | Bookmark the open reader |
| `esc` | Close modal / drawer / console |
| `↑` `↓` (console) | Command history |
| `Tab` (console) | Complete command, argument or card number |

## Console reference

```
help · man <cmd> · ls · cat paper · search batteries · open 1 · read 2
like 3 · save 1 · cite bibtex 2 · note 2 try the sulfide model
quiz 1 · review · focus 25 · theme amber · lang hi · collections · print
stats · whoami · points · date · clear · exit · sudo
```

Aliases: `go`/`cd` = `goto`, `find`/`grep` = `search`, `s`/`bookmark` = `save`, `o` = `open`, `r` = `read`, `l` = `like`, `quit` = `exit`.
```

### PASTE BLOCK E — replace the “Run / Deploy” section

```markdown
## Running locally

```bash
python3 -m http.server 8080     # or: npx serve .
# open http://localhost:8080
```

Use localhost (not `file://`) if you want the service worker and install prompt — those require HTTPS or localhost.

## Deploying

Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages) — upload the folder as-is. Relative URLs in `manifest.json` and `sw.js` handle sub-path deploys like `example.com/knowlegify/`.

### Shipping an update

The service worker is network-first, so new files arrive on the next load; the cache exists for offline. When you release, bump `CACHE` in `sw.js` (e.g. `knowlegify-v3.0.1`) so old caches are cleaned up.

### Link previews

`og:image` is relative in `index.html` so the project runs anywhere. Before sharing, change it to an absolute URL (`https://yourdomain/og-image.png`) — most scrapers don't resolve relative paths.

## Single-file build

```bash
python3 tools/inline.py         # or: npm run build:inline
```

Produces `single-file.html` — CSS, JS and the favicon inlined — for environments that can only load one file. The PWA manifest link is dropped in that build; everything else behaves identically.
```

### PASTE BLOCK F — add a “Tests” section

```markdown
## Tests

```bash
pip install playwright && python3 -m playwright install chromium
python3 tests/e2e.py
```

33 checks covering console history/completion/`man`, reader notes + citation styles + highlight capture, collections and `.bib` export, quiz scoring and review scheduling, Hindi switching, heatmap rendering, manifest/service-worker registration, and state persistence across reload. The suite starts its own static server on port 8931.
```

### PASTE BLOCK G — add a “Data & privacy” note

```markdown
## Data & privacy

Everything is stored in `localStorage` under `kgx_state_v3` — points, streaks, notes, highlights, collections, uploads, review schedule. Nothing is uploaded anywhere; collection "share" links encode the list inside the URL fragment, which is never sent to a server.

Export a JSON backup from **Settings → data → export** (or the avatar menu) and import it on another machine. v2 saves (`kgx_state_v2`) are migrated automatically on first load.
```

### PASTE BLOCK H — update Roadmap / Known limitations (optional)

```markdown
## Known limitations

- Hindi coverage: full interface + 3 resources/quizzes. Remaining abstracts stay English by design — add entries to `KG_CONTENT_HI` in `i18n.js` as they're translated.
- Shared collection links reference library IDs; resources you uploaded yourself won't resolve on someone else's machine (the import sheet lists them, but they must exist locally).
- The service worker only registers over HTTPS/localhost, so `file://` previews skip offline support.
- Search is client-side substring matching, not fuzzy — fine at this catalogue size, would need an index if the library grows into the thousands.
```

---

## 4. Merge checklist

1. Copy `i18n.js`, `manifest.json`, `sw.js`, `favicon.svg`, `og-image.png`, `icons/`, `tools/`, `tests/` into the repo root as laid out above.
2. Replace `index.html`, `styles.css`, `app.js` with the v3 versions (Cloudflare scripts removed — re-add if your host injects them).
3. Open locally on `localhost`; confirm the boot sequence finishes, onboarding appears, and no console errors.
4. Check **Leaderboard** renders stats + heatmap, **My research** shows the seven tabs, and the reader opens with notes/highlights/citation.
5. Lighthouse → installability pass (manifest + SW). Install the app once to verify icons and maskable safe zone.
6. Set the absolute `og:image` URL; validate with a link-preview debugger.
7. Paste Blocks B–H into `readme.md` (or send me the file and I'll merge them inline).
8. Remove `single-file.html` from the repo if you don't want the generated duplicate (or keep it and rebuild with `tools/inline.py` whenever you ship).
