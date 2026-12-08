<div align="center">

# Knowlegify — Research & Learning Terminal

**Discover research. Organize what you learn. Build a lasting learning habit.**

![Knowlegify research and learning platform poster](assets/knowlegify-postee.png)

[Live Preview](https://keshav-cmd.github.io/Knowlegify/) · [Download the Android APK](https://github.com/keshav-cmd/Knowlegify/raw/refs/heads/main/App/Knowlegify.apk)

`learn` · `research` · `innovate` · `collaborate`

**Web v3.0** · offline-first PWA · English / हिन्दी · zero build step

</div>

---

Knowlegify is a terminal-inspired learning and research platform for students, researchers, innovators, and lifelong learners. It brings resource discovery, personal research organization, interactive quizzes, focus sessions, and learning progress tracking into one responsive interface.

Use Knowlegify to explore educational resources, read them in a distraction-free reader with personal notes and highlights, save material into named reading lists, test your understanding, revisit the questions you missed, and make time for focused study—all in a distinctive, command-line-inspired environment.

> **Our vision:** Create an interconnected learning environment where curiosity drives discovery and knowledge has no boundaries.

## Contents

- [Features](#features)
- [What's new in v3](#whats-new-in-v3)
- [Live preview](#live-preview)
- [Android app](#android-app)
- [Getting started](#getting-started)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Console commands](#console-commands)
- [Research resources](#research-resources)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Data and privacy](#data-and-privacy)
- [Tests](#tests)
- [Roadmap](#roadmap)
- [Known limitations](#known-limitations)
- [Contributing](#contributing)
- [License](#license)
- [Creator](#creator)

## Features

### Research library and discovery

- Browse educational and research resources across knowledge domains.
- Explore papers, articles, books, reports, experiments, and simulations.
- Follow links to established research repositories and learning platforms.
- Search across titles, authors, tags, and abstracts; sort by recommended, trending, rating, newest, or A–Z.
- Find material and inspiration for independent study and research ideas.

### Reader, notes, and highlights

- Open any resource in a reader with its abstract, key findings, and methods.
- Track reading progress with three checkpoints, or mark a resource complete.
- Write personal notes per resource; notes save automatically as you type.
- Select text in the abstract, findings, or methods to create an inline highlight. Click a highlight to remove it.
- All notes and highlights are collected under **My Research**, and appear when you print the article.
- Explore each entry's source directly, or search an aggregator library by the exact title.

### Personal learning dashboard

- Review research points, learning progress, and study streaks.
- Keep track of daily objectives and recommended resources.
- View a points-history chart and a 26-week activity heatmap.
- View personal research and learning statistics.

### My Research

- Save useful resources to a personal collection of bookmarks.
- Keep research materials and learning interests organized across seven tabs: uploads, bookmarks, collections, notes, review queue, in progress, and history.

### Collections and citations

- Group resources into named, ordered reading lists such as "thesis sources" or "week 3 reading".
- Export a list as Markdown, BibTeX, or JSON.
- Share a list through a link that recreates it on the receiving device.
- Copy citations in APA, BibTeX, MLA, or IEEE. The reader remembers your preferred style.

### Quizzes and leaderboard

- Practice concepts with interactive, subject-based quizzes.
- Reinforce previously learned material through spaced review: missed questions return after 1, 3, and 7 days, and retire after two correct answers.
- Follow due items in the review queue, the quizzes page, and the daily objective.
- See weekly and all-time leaderboard rankings and compare research points.

### Focus sessions

- Choose a 15-, 25-, or 50-minute study session.
- Use structured intervals to build consistent study habits.
- Earn research points for completed sessions.

### Terminal-inspired interface

- Use keyboard shortcuts and quick commands to navigate.
- Recall command history with `↑`/`↓`, complete commands with `Tab`, and read per-command help with `man`.
- Search for resources, switch themes, change language, copy citations, and write notes from the console.
- Work in a responsive, dark interface with a green visual identity and monospaced typography.

### Language, print, and offline use

- Switch the interface between English and Hindi from the top bar, Settings, or the `lang` command.
- Print a single article—notes and highlights included, interface controls removed—or print the current page without the sidebar, rail, and console.
- Install Knowlegify as an app and keep using it offline; the interface shell is cached after the first visit.

### More tools

- Notifications, research uploads, user profiles, and statistics.
- Settings for callsign, theme, sound, interests, language, and data export or reset.
- Light, responsive layouts for desktop and mobile, plus three interface themes.

> Features, scoring values, and data persistence can vary by version. The current web build is v3.0.

## What's new in v3

- **Console upgrades** — command history, tab completion (including resource numbers such as `open 1`), and `man <command>` pages.
- **Reader notes and highlights** — notes save automatically; selected text becomes an inline highlight that can be removed with a click.
- **Collections** — named, ordered reading lists with `.md`, `.bib`, and `.json` export, plus shareable links.
- **Four citation styles** — APA, BibTeX, MLA, and IEEE, with the preference remembered.
- **Spaced review** — quiz misses return after 1, 3, and 7 days and retire after two correct answers.
- **Activity heatmap** — a 26-week contribution grid on the leaderboard screen.
- **Hindi interface** — the interface, three resources, and three quizzes are available in Hindi, with the document language set correctly.
- **Print support** — clean article printing and page printing without navigation chrome.
- **Installable, offline-capable app** — a web app manifest and a network-first service worker.

## Live preview

Try the web application: **[keshav-cmd.github.io/Knowlegify](https://keshav-cmd.github.io/Knowlegify/)**

## Android app

Download the Knowlegify Android package from the repository:

**[Download Knowlegify.apk](https://github.com/keshav-cmd/Knowlegify/raw/refs/heads/main/App/Knowlegify.apk)**

The APK is stored at `App/Knowlegify.apk` in this repository. On Android, open the downloaded APK and follow the device's installation prompts. Android may ask you to allow installation from the source you used. Install APKs only from sources you trust.

The APK is packaged from the web application and can lag behind the current web release. If a feature described here is missing in the APK, the live preview is the current version.

## Getting started

### Requirements

- A modern web browser.
- Git (for cloning the repository).
- Python 3 or Node.js (optional, for serving the folder locally).
- A code editor such as Visual Studio Code (optional).

### Run locally

```bash
git clone https://github.com/keshav-cmd/Knowlegify.git
cd Knowlegify
```

Open `index.html` in a browser, or serve the folder with a local server:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Opening the file directly works, but the service worker and install prompt require `https://` or `http://localhost`. Use a local server when testing offline behaviour or installation.

### Single-file build

```bash
python3 tools/inline.py          # or: npm run build:inline
```

Produces `single-file.html` with the styles, scripts, and favicon inlined, for environments that can load only one file. The manifest link is omitted in that build; everything else behaves the same. Rebuild after changing the source files.

### Deploying

Any static host works—GitHub Pages, Netlify, Vercel, or Cloudflare Pages. Upload the folder as it is; no build step is required. Relative URLs in `manifest.json` and `sw.js` handle sub-path deployments such as `example.com/knowlegify/`.

### Shipping an update

The service worker is network-first, so new files arrive on the next visit; the cache exists for offline use. When releasing, bump `CACHE` in `sw.js` (for example `knowlegify-v3.0.1`) so old caches are removed.

### Link previews

`og:image` in `index.html` points to `og-image.png` as a relative path so the project runs anywhere. Before sharing the link widely, change it to an absolute URL (`https://yourdomain/og-image.png`), because most link previewers do not resolve relative paths.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Open resource search |
| `1` | Go to Home |
| `2` | Open Explore Library |
| `3` | Open My Research |
| `4` | Open Quizzes |
| `5` | Open Leaderboard |
| `` ` `` | Toggle the terminal console |
| `b` | Save the current resource |
| `Esc` | Close the active window |
| `↑` `↓` | Command history (console) |
| `Tab` | Complete a command, argument, or card number (console) |

## Console commands

Open the console with `` ` `` and type `help` for the full list, or `man <command>` for usage and examples.

```text
help · man <cmd> · goto <view> · ls · cat <category> · search <query>
open <n> · read <n> · like <n> · save <n> · cite <style> [n] · note <n> <text>
quiz <1-3> · review · focus <minutes> · upload
stats · whoami · points · date · collections · print
theme <green|amber|cyan> · lang <en|hi> · clear · exit · sudo
```

Aliases: `go`/`cd` = `goto`, `find`/`grep` = `search`, `s`/`bookmark` = `save`, `o` = `open`, `r` = `read`, `l` = `like`, `list` = `ls`, `status` = `stats`, `quit` = `exit`.

Card numbers shown on each card (for example `#02`) are the numbers used by `open`, `read`, `like`, `save`, and `cite`.

## Research resources

Knowlegify links to external educational and scientific resources. The availability and terms of use for these services are determined by their respective providers.

| Resource | Description |
| --- | --- |
| [National Digital Library of India](https://ndl.iitkgp.ac.in/) | Digital educational resources |
| [NDL Research Papers](https://ndl.iitkgp.ac.in/ndl_re) | Research papers and publications |
| [NDL Articles](https://ndl.iitkgp.ac.in/ndl_nw) | Articles and learning materials |
| [Open Library](https://openlibrary.org/) | Books and reading resources |
| [PhET Interactive Simulations](https://phet.colorado.edu/en/simulations/browse) | Interactive science and mathematics simulations |
| [India Science & Technology](https://www.indiascienceandtechnology.gov.in/mega-science-projects-facilities/) | Indian science projects and facilities |
| [NDL Patents](https://ndl.iitkgp.ac.in/ndl_pt) | Patent-related resources |

## Technology

Knowlegify uses lightweight web technologies to deliver an interactive learning experience.

| Technology | Use |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Styling, layouts, themes, responsive design, and print styles |
| JavaScript | Application logic and interactions |
| SVG | Lightweight interface icons and favicon |
| Local Storage | Client-side persistence of all personal data |
| Web App Manifest | Installable application metadata and icons |
| Service Worker | Offline shell and cache management |
| i18n module | English and Hindi interface text |

No framework, bundler, or analytics script is used in the source.

## Project structure

```text
Knowlegify/
├── index.html              # Application shell: metadata, header, console, modal
├── styles.css              # Styling, themes, responsive layouts, print styles
├── app.js                  # Application logic and interactions
├── i18n.js                 # English and Hindi dictionaries and content overlays
├── manifest.json           # Web app manifest
├── sw.js                   # Service worker (offline shell)
├── favicon.svg             # Brand favicon
├── og-image.png            # 1200×630 link-preview card
├── README.md               # Project documentation
├── patch.md                # v2 → v3 change sheet and merge notes
├── icons/
│   ├── icon-192.png        # App icon
│   ├── icon-512.png        # App icon
│   └── maskable-512.png    # Maskable app icon
├── tools/
│   └── inline.py           # Builds single-file.html
├── tests/
│   └── e2e.py              # End-to-end test suite
├── single-file.html        # Generated: everything inlined (optional)
├── App/
│   └── Knowlegify.apk      # Android application package
└── assets/                 # Images and additional resources
```

## Data and privacy

All personal data—points, streaks, notes, highlights, collections, uploads, and the review schedule—is stored in the browser's Local Storage under the key `kgx_state_v3`. Nothing is uploaded to a server.

Collection share links encode the list inside the URL fragment, which browsers do not send to servers.

Use **Settings → data → export** (or the avatar menu) to save a JSON backup, and **import** to restore it on another device. Saves from earlier versions (`kgx_state_v2`) are migrated automatically on first load.

## Tests

```bash
pip install playwright
python3 -m playwright install chromium
python3 tests/e2e.py
```

The suite runs 33 checks against a local server on port 8931: console history, tab completion and manual pages; reader notes, citation styles and highlight capture; collections and BibTeX export; quiz scoring and review scheduling; Hindi switching; heatmap rendering; manifest and service-worker registration; and persistence across reloads.

## Roadmap

Delivered in v3.0:

- [x] Offline-capable, installable app (PWA)
- [x] Notes, highlights, collections, and citation export
- [x] Spaced review of quiz mistakes
- [x] Hindi interface
- [x] Print-friendly articles

Potential future directions include the following. These are ideas, not a promise that the features are currently available.

- [ ] User accounts and cloud-based research storage
- [ ] Real-time collaborative research
- [ ] AI-assisted resource recommendations and paper summaries
- [ ] Advanced document search and categorization
- [ ] Community discussions and knowledge sharing
- [ ] Expanded quizzes and assessments
- [ ] Learning analytics and research insights
- [ ] Backend support and cross-device synchronization

## Known limitations

- Hindi coverage includes the full interface plus three resources and three quizzes. Remaining abstracts stay in English by design; more can be added in `i18n.js` as they are translated.
- Collection share links reference library entries. Resources you uploaded yourself will be listed on the receiving device but will not open unless they exist there.
- The service worker registers only over `https://` or localhost, so opening `index.html` directly skips offline support.
- Search is client-side substring matching, not fuzzy search. That is adequate at the current catalogue size but would need an index if the library grew into the thousands.
- The Android APK is built separately from the web source and may not include the newest changes.

## Contributing

Bug reports, suggestions, and contributions are welcome. To propose a change:

1. Fork this repository.
2. Create a branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Make and test your changes.
4. Commit your work:
   ```bash
   git commit -m "Add: describe your change"
   ```
5. Push the branch and open a Pull Request.

## License

No license has been specified yet. Unless and until a license is added, the project remains subject to the copyright holder's rights. Contact the project owner before redistributing, modifying, or using it commercially.

## Creator

**Keshav Jha** created **Knowlegify — Research Terminal v3.0**, an independent project for connecting students, researchers, innovators, and lifelong learners through technology.

---

<div align="center">

**KNOWLEGIFY · KNOWLEDGE WITHOUT BOUNDARIES**

*Empowering curiosity. Connecting knowledge. Inspiring innovation.*

</div>
