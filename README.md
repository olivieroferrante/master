# Engineering Physics

One website for my master's at Politecnico di Milano (2026/27 to 2027/28): books, drills, games, simulations and exams of every course, plus the plan of the two years.
Open `index.html` with a double click, or publish the folder with GitHub Pages. No installation, no build step.

## Put it on GitHub

The website of GitHub takes 100 files at a time. Every folder here has fewer, so three uploads are enough.

1. On github.com create a new **public** repository, for example `engineering-physics`.
2. Press **uploading an existing file**. Drag in `core`, `radio`, `tools` and the loose files (`index.html`, `courses.js`, `manifest.webmanifest`, `sw.js`, `README.md`). Press **Commit changes**.
3. **Add file, Upload files**: drag in `solid`. Commit.
4. **Add file, Upload files**: drag in `semi`. Commit.
5. **Settings, Pages**: branch `main`, folder `/ (root)`, **Save**. After a few minutes the site is at `https://<your name>.github.io/engineering-physics/`.

To update it later, upload only the files that changed, in the same place.

## Your progress

- Each course keeps the same storage name, item names and GitHub gist as its old website. On `olivieroferrante.github.io`, in the same browser, the progress is already there.
- On another device: Settings, Sync, paste the GitHub token once. It connects all the courses and the plan.
- Settings also has a backup file and, on the published site, "Save everything on this device" for studying without internet.

## What is where

| | |
|---|---|
| `courses.js` | The list of courses: name, colours, artwork, storage names |
| `index.html`, `core/hub.js` | Home, Play, Plan, Settings |
| `core/app.js` | The engine of every course page |
| `core/papers.js` | Exam simulation with papers and timer (Semiconductors, Radiometry) |
| `core/common.js` | Storage, plan, sync, icons |
| `core/search.js`, `core/art.js` | Search in all the courses; the animated posters |
| `core/style.css`, `core/course.css` | Design |
| `solid`, `semi`, `radio` | One folder per course |
| `sw.js`, `core/files.json` | Offline copy |

In a course folder: `data.js` (topics, quiz, cards, true/false, formulas, exam questions), `drill.js` (drill prompts, build steps, macros, figure list), `book.js`, `lab.js`, `exer.js` (exercises with random numbers, optional), `exam.js` (exam simulation, question bank, calculator), `figs/`.
These content files are the same as in the old websites, so a new version of one of them can be copied over the old one. In `radio/pages` the pages of the study book are stored as images, one file per chapter.

## Add a course

1. Make a new folder with `data.js`, `drill.js`, `book.js`, `lab.js`, `figs/` and, if needed, `exer.js`, in the same format as `semi`. Copy `semi/index.html` and change the course id, the title and the colour. Remove the `exer.js` and `papers.js` lines if the course does not use them.
2. Write `exam.js`. For an exam made of papers start from `semi/exam.js`; for open questions start from `solid/exam.js`.
3. Add a block to `courses.js`. Choose new storage names and a new gist name. Two artworks are ready and unused: `fringes` and `orbits`.
4. Run `python3 tools/update.py`. It updates the offline list and warns if a folder has more than 100 files.

Rules worth keeping: never change the id of an item (the progress is saved under it), never put the GitHub token in a file, load content with `<script>` and not with `fetch` (otherwise the double click stops working).

Fonts: Archivo and Newsreader (SIL Open Font License, in `core/fonts`). Formulas: KaTeX (MIT).
