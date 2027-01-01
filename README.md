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

To update it later, upload only the files that changed, in the same place. After an update with the iPhone, open the site once with a good connection, so the saved copy is renewed.

## Your progress

- Each course keeps the same storage name, item names and GitHub gist as its old website. On `olivieroferrante.github.io`, in the same browser, the progress is already there.
- On another device: Settings, Sync, paste the GitHub token once. It connects all the courses and the plan.
- Settings also has a backup file and, on the published site, "Save everything on this device" for studying without internet.

## What you can do in a course

- **Drill**: prompts that come back at the right time. The arrow near the counter (or the key U) undoes the last rating.
- **Match**: ten names, ten formulas, against the clock.
- **Save** and **Add a note**, on every prompt, question, card, exercise and chapter: you find them in Saved and notes, where the notes can be copied all together.
- **Progress**: weakest topics first (tap one to study it), answers of the last 30 days, reviews of the next two weeks, all the simulations. With an exam date in the Plan, it says how many new prompts to do each day.
- **Exam simulation**: past papers, random papers, and mock exams with model answers where each step shows its points.
- **Formulas**, Print: the formula sheet on paper or in a PDF. Printing works on the chapters of the book too.
- **Periodic table** (Solid State): cards, quizzes and a game to learn the 118 elements, with the symbol, the Italian and English names and Z.
- **To do** (in the menu of the home): what to do, day by day, for one course or for all. The page of each course shows its things for today. What you leave behind can be moved to today with one button. It syncs with the plan.
- On the Mac press **?** for the list of the keys.

## What is where

| | |
|---|---|
| `courses.js` | The list of courses: name, colours, artwork, storage names |
| `index.html`, `core/hub.js` | Home, Play, Plan, Settings |
| `core/app.js` | The engine of every course page |
| `core/plus.js` | Match, Progress, saved items, notes, chapters read, pace to the exam, help with the keys |
| `core/elements.js` | The periodic table; its data are in `solid/elements.js`, and `elements` in `courses.js` switches it on |
| `core/papers.js` | Exam simulation with papers and timer (Semiconductors, Radiometry) |
| `core/common.js` | Storage, plan, sync, icons |
| `core/search.js`, `core/art.js` | Search in all the courses; the animated posters |
| `core/style.css`, `core/course.css` | Design |
| `solid`, `semi`, `radio` | One folder per course |
| `sw.js`, `core/files.json` | Offline copy |

In a course folder: `data.js` (topics, quiz, cards, true/false, formulas, exam questions), `drill.js` (drill prompts, build steps, macros, figure list), `book.js`, `lab.js`, `exer.js` (exercises with random numbers, optional), `mocks.js` (mock exams with model answers and points, optional), `exam.js` (exam simulation, question bank, calculator), `figs/`.
At the end of `data.js` there is the list of the Match game: `[topic, name, formula]`, one line of LaTeX for each formula. The game needs at least 10.
`radio/electronics.js` is the extra section **Electronics from zero** (drawings: `radio/figs/el_*.svg`). It is a second book inside the course: `extra` in `courses.js` switches it on. It has its own page and its own reading place, and it does not count in the chapters read or in the exam statistics.

These content files are the same as in the old websites, so a new version of one of them can be copied over the old one. In `radio/pages` the pages of the study book are stored as images, one file per chapter.

## Add a course

1. Make a new folder with `data.js`, `drill.js`, `book.js`, `lab.js`, `figs/` and, if needed, `exer.js`, in the same format as `semi`. Copy `semi/index.html` and change the course id, the title and the colour. Remove the `exer.js`, `mocks.js` and `papers.js` lines if the course does not use them.
2. Write `exam.js`. For an exam made of papers start from `semi/exam.js`; for open questions start from `solid/exam.js`.
3. Add a block to `courses.js` (`todo` is optional: a ready-made list of things to do by day). Choose new storage names and a new gist name. Two artworks are ready and unused: `fringes` and `orbits`.
4. Run `python3 tools/update.py`. It updates the offline list and warns if a folder has more than 100 files.

Rules worth keeping: never change the id of an item (the progress is saved under it), never put the GitHub token in a file, load content with `<script>` and not with `fetch` (otherwise the double click stops working).

Fonts: Archivo and Newsreader (SIL Open Font License, in `core/fonts`). Formulas: KaTeX (MIT).
