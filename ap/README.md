# AP Physics in Physics Hub

Open [the course directory](https://physics-hub-f2h.pages.dev/#ap-physics) in a browser. For offline study, keep `index.html`, `app.js`, `styles.css`, `assets/` and `ap/` together and open `index.html`. No build or sign-in is needed.

| Course | Units | Lessons | Imported question entries |
| --- | --- | ---: | ---: |
| [AP Physics 1](https://physics-hub-f2h.pages.dev/#ap-physics/physics-1) | 1–8 | 50 | 1,195 |
| [AP Physics 2](https://physics-hub-f2h.pages.dev/#ap-physics/physics-2) | 9–15 | 49 | 1,692 |
| [AP Physics C Mechanics](https://physics-hub-f2h.pages.dev/#ap-physics/mechanics) | 1–7 | 46 | — |
| [AP Physics C Electricity and Magnetism](https://physics-hub-f2h.pages.dev/#ap-physics/electricity) | 8–13 | 39 | — |

## How to study

- The site opens in light mode. Select **Night mode** (the moon beside Search on a phone) to use a dark background. The sun switches back to light mode. This preference is saved in the current browser when storage is available.
- Start with a lesson. **Math help** reviews the specific math used there. Try the interactive diagram and predict the change before moving its slider. Click the diagram for a larger view.
- Attempt the worked example on paper. **Show hint**, **Show derivation** and the final self-check’s **Show explanation** open independently. All four courses have these activities in every lesson.
- In Physics 1 and 2, **Practice** at the top of a unit opens the whole collection. The numbered practice link inside a lesson selects questions on that topic. **Review** takes you back to the relevant lesson.
- Under **Find a question**, filter by source, format, topic or words. MCQ means multiple choice and FRQ means free response. Search for `#11` to find question 11 in the selected sources. The navigation grid counts positions in your filtered results. The heading preserves the source number.
- **Reading view** fits the question and choices to your screen. **Original sheet** shows the printed problem with any answer highlighting removed. You can enlarge figures in either view.
- For multiple choice, select an answer and click **Check answer**. If the question asks for two choices, select both. A green check marks a correct answer as complete. A red × means you can change your answer and try again. A later mistake leaves an earlier completion intact.
- **Show explanation** opens the solution separately. You can reveal it without selecting an option. Changing the answer or moving to another question hides the solution. If a separate worked guide was supplied, it is inside the explanation.
- For free response, compare your work with the solution. At the bottom, choose **Mark complete** or **Needs more work**. Select the same button again to clear that mark.
- The grid shows your progress across all pages of the filtered results. Repeated copies of the same question share a mark. **Clear filters** keeps your progress. This browser saves marks locally when storage is available. Each question opens with the choices blank.
- Use the bookmark icon to save a course, unit, lesson or individual question in your browser. A question bookmark reopens with its solution hidden.

## What the counts include

The import covered 292 PDFs and 15 Word files. A worksheet and its answer key count as one set. The same worksheet supplied in two document formats counts once.

| Course | Question banks | Progress checks | Practice exam | Multiple choice | Free response |
| --- | ---: | ---: | ---: | ---: | ---: |
| Physics 1 | 963 | 188 | 44 | 1,139 | 56 |
| Physics 2 | 1,536 | 156 | 0 | 1,422 | 270 |
| Total | 2,499 | 344 | 44 | 2,561 | 326 |

All 2,887 numbered entries have written solutions. Repeated questions can share a solution. Of the multiple-choice entries, 19 require two selections. In 1,389 entries an additional original worked guide is available.

Source set numbers identify files. Lesson numbers identify teaching topics. A question can cover more than one topic. **Skip repeated questions** keeps one copy within the current unit and filters. It is on by default when following a lesson’s practice link in a unit with repeats. Selecting a source first lets you preserve that source’s numbering.

The supplied Physics 1 Unit 4 bank repeats 77 questions from Unit 3. The 27 momentum problems from the progress check and practice exam come first. Select **Topic → Unit 4 only** for all the momentum questions, or **Also in Unit 3** to see the repeated energy questions. Other units with material from a different unit offer the same choice.

The site notes source errors where they affect the problem. Examples include the damaged friction table in Physics 1 Unit 2, inconsistent units or decimals in Physics 2, and the corrected decay key for Set 15.8, question 4. Corrections to the reasoning appear in the hidden solutions.

## Editing the site

- `catalog.js` defines the four courses, their unit order and the lesson parser. Each file in `courses/` contains one course. One line is one paragraph. Use `#` for a lesson, `^` after its introduction for math help, `##` for a heading, `=` for a displayed equation, `~` for an interactive figure and `>` for a note. Inline math goes between dollar signs. The `@` line titles a worked example. Follow it with the task, hint and solution steps. The last line uses `? prompt | explanation`.
- `figures.js` and the `*-models.js` files define interactive lesson diagrams. `solution-figures.js`, `lab-graphs.js` and the `*-sketches.js` files supply illustrations in worked answers. The experimental graphs fit the data shown in the questions.
- `bank/index.js` lists question IDs in order, their lesson links and repeated entries. Each `bank/<unit>/index.js` contains the full records for one unit. The browser loads these on demand. A question’s `-q.webp` is the printed prompt. An optional `-a.webp` is the additional guide.
- In a record, `reading.parts` holds the prompt followed by the choices. `¶` separates paragraphs and `§0§` is the first figure in `reading.art`. Its four pixel coordinates and description refer to `reading.sheet`. The `solution` string separates steps with ` | `. Keep copies with the same `ref` synchronized. Preserve question IDs and lesson order so links and saved items still work.
- `study.js` renders the pages, filters, sheet notes and reveal controls. `study.css` styles them. `katex/` includes the local typesetter, fonts and license.

## Verification

Run these from the website root. The first check uses Node and the files in this repository. The browser tests use Playwright and Chrome or Chromium. Set `CHROME_PATH` if the browser executable is elsewhere.

```sh
node tests/check-ap.cjs
node tests/browser-ap.cjs --quick
node tests/browser-ap.cjs
node tests/browser-ap.cjs --night
```

The full check exercises all lessons and every imported question at phone and desktop widths. It tests incorrect and correct attempts, two-choice questions, free-response marks, persistence, filters, diagram enlargement, explanations and original guides. It also checks for off-site requests. Set `PHYSICS_URL` to the full local address of `index.html` to test a static server.
