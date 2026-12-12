# PRIWORLD

An unfinished archive by Paulo Ricardo, served by GitHub Pages at https://pricardocodes.github.io.

Plain HTML, CSS and JavaScript with no build step:

- `content.js`: **everything you'll want to change**: archive entries, projects, the "right now" list
- `assets/images/`: pictures used by the content
- `index.html`: the page layout (hero, about, contact text live here)
- `styles.css`: all styling
- `script.js`: turns `content.js` into the page (no need to touch it)

## Updating content

You can do all of this from the GitHub website, no computer setup needed.

### Add a picture

1. On GitHub, open the `assets/images` folder → **Add file → Upload files**.
2. Drop your image (use simple names: `my-desk.jpg`, no spaces). Commit.
3. Refer to it in `content.js` as `'assets/images/my-desk.jpg'`.

Keep images reasonably small (under ~500 KB; 1600px wide is plenty).

### Add an archive entry

Open `content.js` → pencil icon (edit). Copy one `{ ... },` block inside `archive: [`, paste it at the top of the list (newest first), and change the fields:

```js
{
  id: 'my-new-note',            // unique, lowercase-with-dashes
  type: 'note',                 // essay | note | fragment | log
  label: 'note / 05',
  date: 'dec 08',
  fullDate: 'december 8, 2026',
  color: 'blue',                // red | paper | blue | green | dark
  image: 'assets/images/my-desk.jpg',   // optional cover picture
  imageAlt: 'My desk at night',
  title: 'A new thought',
  summary: 'One line that shows on the card.',
  body: `
First paragraph.

Second paragraph, with **bold**, *italic* and [a link](https://example.com).

## A heading

> A big pull quote.

![A caption under the picture](assets/images/my-desk.jpg)
`,
},
```

Filter counts and the "entries / and counting" number update by themselves. Put `featured: true` on the one entry that should be the big card.

### Add a book or a review (the shelf)

In `content.js`, find `shelf: [` and add a line for each book you finish, in the order you read them:

```js
{ title: 'Pedro Páramo', author: 'Juan Rulfo', year: 2026 },
```

To add a review, give the book a `review` (and optionally a `rating` from 1 to 5 and a `finished` date). The review is written like an archive entry's `body`:

```js
{ title: 'O processo', author: 'Franz Kafka', year: 2026, finished: 'february 2026', rating: 4, review: `
First paragraph of the review.

> A line worth quoting.

Second paragraph.
` },
```

Books with a review get a red bookmark ribbon on their spine. A new `year` starts a new shelf automatically, with the newest year on top.

### Projects and "right now"

Same idea: edit the `projects` and `now` lists in `content.js`. A project can have an `image` (shown on the right instead of the little widget) and a `status` of `active`, `paused`, `shipped` or `idea`. A project without a `body` shows as a blank "incoming" slot.

### Common mistakes

- Every `{ ... }` block ends with a comma.
- Text with an apostrophe (`don't`) needs double quotes `"don't"` or backticks; `body` already uses backticks.
- If the archive or projects suddenly disappear, there's a typo in `content.js`. Undo your last change on GitHub (History) or check the commas.

Push to `main` (or commit on GitHub) and the site updates within a minute or two.

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000.
