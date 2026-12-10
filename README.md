# Khata — education search page

Static one-page front end. Open `index.html` in a browser; no build step.

```
edu-hub/
├── index.html          page shell
├── css/
│   ├── base.css        tokens, reset, focus, dark mode
│   ├── layout.css      header, notebook page, sections
│   └── components.css  search, tabs, cards, rows, table, toast
└── js/
    ├── data.js         sample orders, news, worksheets, questions, syllabus, routine, links
    ├── render.js       HTML templates per content type
    └── app.js          search, class filter, type tabs, toast
```

Replace `js/data.js` with a `fetch()` to your API when you add a back end.
Press `/` to jump to the search box.
