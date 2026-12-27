# Fundamentals of Physics

Visit [Fundamentals of Physics](https://physics-hub-f2h.pages.dev/#fundamentals) or choose **Browse chapters** on the Physics Hub home page. The course follows the same light or night mode as the rest of Physics Hub. For offline use, open [the local course](index.html) in a browser with JavaScript enabled. The lessons, typesetting, diagrams, interactive examples and exercises work locally. Only external references need a network connection. Keep the site directory together when moving it.

## Study a topic

Check the reading time and difficulty in the lesson list or under the lesson title. The estimate includes time to read equations and diagrams. Budget separately for practice. **About** explains how to interpret the three levels.

In a lesson, select **Reading mode** (the book icon beside Search) to hide the navigation and center the text. Diagrams and the physics reference remain available. Select **Exit reading mode** or press **Esc** to restore the outline and full exercise list. Your browser remembers this choice for lessons across Physics Hub.

1. Choose **Volume 1** for Chapters 1–20 or **Volume 2** for Chapters 21–44. Search covers both volumes. Try `interference`, `4.2`, `ch 3 q5`, `14 p23` or `vol 1 page 58`.
2. Open **In this lesson** to jump to a section. Use **Interactive examples** to find diagrams with controls. **Enlarge** keeps the current settings of the live example.
3. Select **Practice** for the chapter, or the practice link inside a lesson for related exercises. Move between the two lists using **Whole chapter** or **Lesson … only**.
4. Work from the prompt and any data shown. **Show answer and explanation** displays the result and the reasoning. **Hide solution** removes them. Moving to another page also closes the answer. **Mark complete** is independent of revealing the answer.
5. At the end of a solution, you can grade your answer with **Correct** or **Needs work**. The latest grade counts toward topic accuracy. Select it again to clear it. Viewing the solution or completing an exercise leaves the grade unchanged.
6. Choose **Mark lesson complete** before the lesson’s practice section. Use **Progress** to see completed lessons, topic accuracy and study history across all three collections. Under **Weak areas**, open a lesson or retry a missed exercise.
7. **Continue** on the course index goes back to your latest exercise or lesson section. On [Home](https://physics-hub-f2h.pages.dev/#home), **Continue studying** keeps your last lesson, up to three recent questions and lesson counts across all three libraries. Your browser saves this activity locally.
8. To move your work, choose **Bookmarks → Export**. The JSON file covers all three courses and can contain written answers. Keep it private. On the other device, select **Bookmarks → Import**, choose the file and review the summary. **Import backup** combines bookmarks, completed work and study history. Existing answers and reading positions are kept unless you choose to replace them.

## Source and coverage

The content follows Halliday, Resnick and Walker, *Fundamentals of Physics*, 12th edition, Volumes 1 and 2 (Wiley). Page numbers count the first PDF page as 1 separately for each volume and the Student Solutions Manual by Sen-Ben Liao. The combined Extended PDF is excluded. The course does not ship the books.

| Material | Count |
| --- | ---: |
| Chapters | 44 |
| Lessons | 268 |
| Checkpoints | 266 |
| Sample problems | 273 |
| Questions | 525 |
| Problems | 3,997 |
| Total exercises | 5,061 |

Prompts and drawings are adapted for the reader. Each exercise has its own explanation. The 558 references to selected manual solutions appear only after opening the corresponding solution. Numerical precision depends on the problem, the constants used and the precision of any readings from graphs. Diagrams can be schematic. Use the labeled values for calculations.

## Editing

- `catalog.js` holds the chapter order, lesson names, pages, exercise ranges and manual page references. Each pair in a range gives the first number and its value until the next change.
- `chapters/NN.js` registers one chapter with `PhysicsBook.add`. The two raw strings hold lessons and exercises. `content.js` parses them. Loaded content stays in the current tab.
- Set the difficulty of new lessons in [lesson-data.js](../lesson-data.js) using each lesson’s bookmark key. Run `node tests/check-lesson-info.cjs --write` from the site root to update reading times after changing the text. See [Editing the site](../ap/README.md#editing-the-site) for the shared rating and timing guidelines.
- In a lesson, use `# 1` to start lesson 1, `## Heading` for a section, $…$ for inline math, `= ` at the beginning of a line for display math, `> ` for a takeaway and `@name` for a figure. Use `@table Caption ~ Heading / Heading ~ Value / Value` for a small table.
- Each exercise occupies one line. The tag takes the form `p12@3` for Problem 12 assigned to lesson 3. Other prefixes are `q`, `c` and `s`. A bare integer is also a problem. Checkpoints and samples use a lesson number and a sequence number such as `c3.1`.
- The fields are `tag Title | Prompt | Answer | First step | Second step`. Separate multiple prompt blocks with ` // `. Put diagrams that interpret a result in a solution step. The fields use vertical bars outside math as delimiters.
- `study.js` renders the reader. `search.js` indexes lessons, titles and prompts. Preserve the separation between prompts and solutions when changing search, bookmarks, navigation or previews. Solutions are hidden for study. They are present in the local JavaScript files, so this is unsuitable for a secure exam.
- `models.js` and `experiments.js` register diagrams and calculations. They load on the first chapter or gallery visit. The element positions in `elements.js` are also used by the reference panel. Use unique IDs. Add each adjustable lesson example to `gallery.js` in reading order. Keep exercise-only examples out of the gallery. `explore.js` handles previews. `reference.js` provides conversions and reference data. `nuclides.js` records the data source for the nuclide chart.
- `study.css` defines the reader layout. The parent directory contains the shared shell, fonts and images. Both courses share the local typesetter and license in `../ap/katex/`.

## Verification

Run from the website root. The content and numerical tests need Node.js. The browser tests also need Playwright and either its Chromium browser, Google Chrome in the default macOS location, or `CHROME_PATH` pointing to Chrome. There is no build step.

```sh
for test in tests/check-*.cjs; do node "$test" || exit 1; done
for test in tests/browser-*.cjs; do node "$test" || exit 1; done
```

For a shorter review while editing a chapter, substitute its number in both commands.

```sh
node tests/check-fundamentals.cjs 4
node tests/browser-fundamentals.cjs 4
node tests/browser-continue.cjs
node tests/browser-progress.cjs
node tests/browser-backup.cjs
```

The browser suite defaults to the local site. `PHYSICS_URL` can specify an absolute URL to the root `index.html`. `WIDTHS=320,375,941,1280` changes the course test widths. Pass `--night` to `browser-fundamentals.cjs` for night mode. Run `node tests/browser-hub.cjs` to check shared navigation, lazy loading, bookmarks and theme changes. `SAMPLES=100` adds seeded trials per adjustable figure in `browser-models.cjs`.

The tests check catalog coverage, typesetting, page references, interaction, solution visibility and layout, as well as calculations in models and selected exercises. They do not independently prove every solution. When correcting an exercise, check each subpart against the source page, dimensions, sign conventions and physical limits. Add a regression case when the correction depends on an easily misread source value.
