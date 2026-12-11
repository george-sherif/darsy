# درسي / Darsy

ICT 213 — Assignment 2 (Web Technologies). A dynamic course catalogue website built with plain HTML, CSS, and JavaScript.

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
| George Sherif Samir Zaki | `main` | Web Team Lead — repo setup, `index.html`, PR reviews & final merge |
| Hana Abogabal | `feat/catalogue-logic` | `js/catalogue.js` (search, filter, `toSorted`, `Math.sumPrecise`, Escape key) |
| Roaa mohamed | `feat/course-page` | `course.html` & `js/course.js` (`?id=` routing & enrolment toggle) |
| Nada Mohamed Ibrahim | `feat/contact-form` | `contact.html` & `js/contact.js` (real-time `blur`/`input`/`submit` validation) |
| Jumana Girgies | `feat/selectors-demo` | `selectors.html` & `js/selectors.js` (interactive DOM selectors) |
| Nour Magdy | `feat/responsive-css` | `css/style.css` (CSS variables, flexbox grid & mobile responsiveness) |
| Nour Mohamed | `feat/course-data` | `js/data.js` dataset & P8 report section |
| Marwan Ali | `docs/p9-section` | P9 report section (variables, functions, arrays, events & embedding) |
| Hamza | `docs/p10-evidence` | P10 & M3 event-listener testing, screenshots & P10 report section |
| Marwan Ahmed | `feat/design-wireframes` | `design/` wireframes/Figma frames, M3 ES2026 research & final QA |
