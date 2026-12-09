# PRIWORLD

An unfinished archive by Paulo Ricardo, served by GitHub Pages at https://pricardocodes.github.io.

Plain HTML, CSS and JavaScript with no build step:

- `index.html`: the page itself (archive, projects, now, about, contact)
- `styles.css`: all styling
- `script.js`: the text that opens in the pop-up for each archive entry and project, plus the filters
- `assets/priworld-collage.png`: the PRIWORLD logo

To add an archive entry, copy one of the `<article class="entry-card ...">` blocks in `index.html`, give it a new `data-entry` id, and add a matching item to `entries` in `script.js`. Update the counts on the filter buttons too.

Push to `main` and the site updates within a minute or two.

Preview locally:

```
python -m http.server 8000
```

Then open http://localhost:8000.
