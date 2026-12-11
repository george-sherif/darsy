# Darsy (درسي)

ICT 213 (Web Programming) - Assignment 2.
A small course website made with plain HTML, CSS, and JavaScript. Students can search and filter courses, open any course page, save courses in the browser, and test DOM selectors.

## Pages

- `index.html`: course list with search, category filter, sorting, and enrol button (`Esc` clears search)
- `course.html?id=js`: shows one course using the `id` in the URL
- `contact.html`: contact form with field checks before submit
- `selectors.html`: page for testing DOM selectors (P10)

## How to run

Just open `index.html` in the browser, or run a local server from the folder:

```bash
python -m http.server 8000
```

## Files

- `css/style.css` - styles and CSS variables
- `js/data.js` - array of the 8 courses
- `js/catalogue.js` - search, filter, sorting (`toSorted`), total hours (`Math.sumPrecise`), and enrol toggle
- `js/course.js` - reads `?id=` from the URL and shows course details
- `js/contact.js` - checks name, email, topic, and message
- `js/selectors.js` - selector buttons logic
- `design/` - wireframe files

## Team

Each member works on their own branch and opens a Pull Request to `main`:

| Member | Branch | Task |
| --- | --- | --- |
| George Sherif Samir Zaki | `main` | Team leader, repo setup, `index.html`, PR review and merge |
| Marwan Ahmed | `feat/catalogue-logic` | `js/catalogue.js` (search, filter, `toSorted`, `Math.sumPrecise`, Escape key) |
| Hamza | `feat/course-page` | `course.html` and `js/course.js` (`?id=` routing and `localStorage`) |
| Marwan Ali | `feat/js-interactions` | `selectors.html`, `js/selectors.js`, and `js/contact.js` validation |
| Hana Abogabal | `feat/contact-html` | `contact.html` form HTML and labels |
| Roaa mohamed | `feat/course-data` | `js/data.js` courses array |
| Nada Mohamed Ibrahim | `feat/design-wireframe` | `design/wireframe.svg` and `design/wireframe.png` |
| Jumana Girgies | `feat/css-styling` | `css/style.css` colors and card styling |
| Nour Magdy | `docs/p8-p9-report` | P8 and P9 report sections |
| Nour Mohamed | `docs/qa-screenshots` | P10 and M3 screenshots and mobile check |
