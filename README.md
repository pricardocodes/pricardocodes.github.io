# PRIWORLD

An unfinished archive by Paulo Ricardo, served by GitHub Pages at https://pricardocodes.github.io.

Plain HTML, CSS and JavaScript with no build step:

- `content.js`: **everything you'll want to change**: projects, the "right now" list, the shelf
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

### Add a book or a review (the shelf)

In `content.js`, find `shelf: [` and add a line for each book you finish, in the order you read them:

```js
{ title: 'Pedro Páramo', author: 'Juan Rulfo', year: 2026 },
```

To add a review, give the book a `review` (and optionally a `rating` from 1 to 5 and a `finished` date). The review uses the same simple formatting as a project's `body` (explained at the top of `content.js`):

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

### Chess games

Each game gets a board in the site's own style, built from its PGN. On chess.com, open the game, choose **Share → PGN** and copy it. Paste it into the `chess` list in `content.js`, between backticks, with an optional `caption`:

```js
chess: [
  { caption: 'my magnum opus', pgn: `[Event "Live Chess"]
[White "pricardo44"]
[Black "someone"]
...
1. e4 e5 2. Nc3 Nc6 ... 1-0` },
],
```

The board turns by itself so your pieces are at the bottom when you played black (it looks for `chessUsername`); add `flip: true` to force it. A game can also be just `{ id: '16722942' }`, the number from chess.com's embed code, which shows chess.com's own board instead.

The board uses [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause, in `assets/vendor/`) and the cburnett pieces by Colin M.L. Burnett (CC BY-SA 3.0, in `assets/pieces/`).

**After editing `content.js`, `script.js` or `styles.css`**, raise the number after `?v=` where `index.html` loads that file (for example `content.js?v=5` → `content.js?v=6`). Otherwise visitors' browsers can keep showing the old version for up to 10 minutes.

### Common mistakes

- Every `{ ... }` block ends with a comma.
- Text with an apostrophe (`don't`) needs double quotes `"don't"` or backticks; `body` already uses backticks.
- If the projects or shelf suddenly disappear, there's a typo in `content.js`. Undo your last change on GitHub (History) or check the commas.

Push to `main` (or commit on GitHub) and the site updates within a minute or two.

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000.
