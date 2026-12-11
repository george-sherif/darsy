# درسي / Darsy

ICT 213 — Assignment 2 (Web Technologies). A dynamic course catalogue website built with plain HTML, CSS, and JavaScript.

Repository: `https://github.com/george-sherif/darsy`

## Pages

- `index.html` — course list with live search (`Escape` clears search), category filter, sorting, and enrolment toggle
- `course.html?id=js` — dynamic course details page loaded from the `?id=` query parameter
- `contact.html` — contact form with live `blur`/`input` and `submit` validation
- `selectors.html` — interactive DOM selector playground showing live selector results on the page

## Running Locally

Open `index.html` directly in any modern browser, or run a local static server from the project root:

```bash
python -m http.server 8000
```

## Project Structure

```text
index.html          Course catalogue page
course.html         Dynamic course details page
contact.html        Contact form page
selectors.html      DOM selector demo page
css/style.css       Responsive styles and CSS custom properties
js/data.js          Courses dataset array
js/catalogue.js     Filtering, sorting (toSorted), sumPrecise, and event delegation
js/course.js        URL query parsing and enrolment state
js/contact.js       Form validation listeners
js/selectors.js     Interactive DOM selector demonstrations
design/             Wireframe SVG & PNG exported from Figma
```

## Team Workflow (GitHub Branches)

Each team member works on their assigned branch and opens a Pull Request into `main`:

1. `git checkout -b <your-branch>`
2. Edit only your assigned files, commit, and push: `git push -u origin <your-branch>`
3. Open a Pull Request for review by the Web Team Lead (`George Sherif Samir Zaki`).

| Member | Branch | Responsibility |
| --- | --- | --- |
| George Sherif Samir Zaki | `main` | Web Team Lead — `darsy` repo, `index.html`, architecture, PR reviews & final merge |
| Marwan Ahmed | `feat/catalogue-logic` | `js/catalogue.js` (search, filter, `toSorted`, `Math.sumPrecise`, Escape key) |
| Hamza | `feat/course-page` | `course.html` & `js/course.js` (`?id=` routing, dynamic rendering & `localStorage`) |
| Marwan Ali | `feat/js-interactions` | `selectors.html`, `js/selectors.js` & real-time `js/contact.js` validation |
| Hana Abogabal | `feat/contact-html` | `contact.html` semantic form markup & labels structure |
| Roaa mohamed | `feat/course-data` | `js/data.js` (8-course dataset array content) |
| Nada Mohamed Ibrahim | `feat/design-wireframe` | `design/wireframe.svg` & `design/wireframe.png` layout & palette |
| Jumana Girgies | `feat/css-styling` | `css/style.css` theme colors, typography & card/button styling |
| Nour Magdy | `docs/p8-p9-report` | P8 & P9 report sections writing & formatting check |
| Nour Mohamed | `docs/qa-screenshots` | P10 & M3 screenshots, mobile check & final QA checklist |
