[README.md](https://github.com/user-attachments/files/36146104/README.md)
# Shikshaa Desk – education portal front end

Static one-page site. No build step: open `index.html` in a browser.

```
edu-portal/
├── index.html      Page structure and semantics
├── css/styles.css  Design tokens, layout, components
├── js/data.js      Sample records (replace with an API call)
├── js/app.js       Search, filters, sorting, rendering
└── README.md
```

## Connecting a backend
Replace `window.PORTAL_DATA` in `js/data.js` with a `fetch()` result, then call `render()`.
Each record: `{id, type, title, summary, date (YYYY-MM-DD), ref, cls, subject?}`.
`type` is one of `order | news | worksheet | test | routine`.

## Replacing image placeholders
In `card()` inside `js/app.js`, swap the `.ph` div for an `<img>` using the record's image URL.
