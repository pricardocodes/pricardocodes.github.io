// Renders the projects, "right now" list and shelf from content.js.
// To change what the site says, edit content.js, not this file.

const site = Object.assign({ now: [], projects: [], shelf: [], chess: [] }, window.PRIWORLD);

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// The stylesheet shows everything in lower case. Project and book names keep
// the capitals they were typed with, wherever they appear in a text.
const names = [
  ...site.projects.map((project) => project.name),
  ...site.shelf.map((book) => book.title),
  ...site.now.filter((item) => item.label === 'reading').map((item) => item.title),
].filter((name) => /\p{L}/u.test(name || ''))
  .sort((a, b) => b.length - a.length)
  .map((name) => escapeHtml(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const namePattern = names.length ? new RegExp(`<[^>]*>|(?<!\\p{L})(?:${names.join('|')})(?!\\p{L})`, 'giu') : null;
const keepNames = (html) => (namePattern
  ? html.replace(namePattern, (match) => (match.startsWith('<') ? match : `<span class="keep-case">${match}</span>`))
  : html);

// Text with line breaks ("\n") → escaped HTML with <br />.
const lines = (value) => escapeHtml(value).replace(/\n/g, '<br />');

// **bold**, *italic*, [text](url)
function inline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, label, url) => {
      const safe = /^(https?:|mailto:|#|\/|\.\/|assets\/)/i.test(url) ? url : '#';
      return `<a href="${safe}" target="_blank" rel="noreferrer">${label}</a>`;
    });
}

// Tiny markdown: paragraphs, ## headings, > quotes, ![caption](image).
function renderBody(source) {
  return keepNames(String(source || '').trim().split(/\n\s*\n/).map((block) => {
    const text = block.trim();
    const image = text.match(/^!\[(.*?)\]\((.+?)\)$/);
    if (image) {
      const [, caption, src] = image;
      return `<figure class="dialog-figure"><img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" loading="lazy" />${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`;
    }
    if (text.startsWith('## ')) return `<h3>${inline(text.slice(3))}</h3>`;
    if (text.startsWith('>')) return `<p class="pullquote">${inline(text.replace(/^>\s?/gm, ''))}</p>`;
    return `<p>${inline(text).replace(/\n/g, '<br />')}</p>`;
  }).join(''));
}

const pad = (n) => String(n).padStart(2, '0');

// ─── Now ───────────────────────────────────────────────────────
const nowList = document.querySelector('[data-now-list]');
if (nowList) {
  nowList.innerHTML = site.now.map((item) => `
    <div class="now-item"><span class="now-label">${escapeHtml(item.label)}</span><strong>${keepNames(escapeHtml(item.title))}</strong>${item.detail ? `<span class="now-detail">${keepNames(escapeHtml(item.detail))}</span>` : ''}</div>`).join('');
}

// ─── Projects ──────────────────────────────────────────────────
const statusNames = { active: 'active', paused: 'paused', shipped: 'shipped', idea: 'incoming' };
const projectList = document.querySelector('[data-project-list]');
if (projectList) {
  projectList.innerHTML = site.projects.map((project, i) => {
    const status = statusNames[project.status] ? project.status : 'idea';
    const tags = (project.tags || []).length ? `<div class="project-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>` : '';
    const main = `<div class="project-index">${pad(i + 1)}</div><div class="project-main"><div class="project-title-line"><h3>${escapeHtml(project.name)}</h3><span class="status-tag ${status}">${statusNames[status]}</span></div><p>${keepNames(escapeHtml(project.description))}</p>${tags}</div>`;
    if (!project.body) {
      return `<article class="project-row project-idea">${main}<div class="project-side idea-mark">✳</div></article>`;
    }
    const preview = project.image
      ? `<div class="project-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || '')}" loading="lazy" /></div>`
      : (project.preview || '');
    return `<article class="project-row" data-status="${status}">${main}<div class="project-side">${preview}<button class="project-open" data-open-project="${escapeHtml(project.id)}">${escapeHtml(project.button || 'read more')} <span>↗</span></button></div></article>`;
  }).join('');
}

// ─── Shelf ─────────────────────────────────────────────────────
const spineColors = ['red', 'yellow', 'blue', 'green', 'pink', 'paper', 'dark'];
const spineHeights = [300, 272, 326, 288, 312, 262, 296];
const shelfEl = document.querySelector('[data-shelf]');
if (shelfEl) {
  const years = [...new Set(site.shelf.map((book) => book.year))].sort((a, b) => b - a);
  shelfEl.innerHTML = years.map((year) => {
    const books = site.shelf.map((book, index) => ({ book, index })).filter(({ book }) => book.year === year);
    const reviewed = books.filter(({ book }) => book.review).length;
    const spines = books.map(({ book, index }, i) => {
      const color = spineColors[index % spineColors.length];
      const height = spineHeights[index % spineHeights.length];
      const width = Math.round(Math.min(84, Math.max(58, 46 + book.title.length * 1.1)));
      const short = book.short || String(book.author || '').trim().split(/\s+/).pop();
      return `<li><button class="spine spine-${color}${book.review ? ' has-review' : ''}" style="--h: ${height}px; --w: ${width}px" data-open-book="${index}"><span class="spine-title">${escapeHtml(book.title)}</span><span class="spine-author">${escapeHtml(short)}</span><span class="visually-hidden">, ${escapeHtml(book.author)}${book.review ? ', review written' : ''}</span></button></li>`;
    }).join('');
    return `<div class="shelf-year"><div class="shelf-year-head"><h3>${escapeHtml(year)}</h3><span>${pad(books.length)} books / ${pad(reviewed)} reviews</span></div><ul class="shelf-row" aria-label="Books read in ${escapeHtml(year)}">${spines}</ul></div>`;
  }).join('');
}
const shelfSummary = document.querySelector('[data-shelf-summary]');
if (shelfSummary) shelfSummary.textContent = 'everything I read, in the order I read it. pick a spine to see what I thought (im really bad at taking the time to write a review). if there’s a ribbon means there’s a review.';

// ─── Chess ─────────────────────────────────────────────────────
const chessEl = document.querySelector('[data-chess]');
if (chessEl) {
  // A game with a pgn gets the site's own board (chess-board.js fills it in);
  // a game with only a chess.com id gets chess.com's embed.
  chessEl.innerHTML = site.chess.map((game, index) => ({ game, index }))
    .filter(({ game }) => game.pgn || /^\d+$/.test(String(game.id)))
    .map(({ game, index }, n) => {
      const board = game.pgn
        ? `<div class="chess-viewer" data-chess-viewer="${index}"></div>`
        : `<div class="chess-board"><iframe id="chess-${game.id}" src="https://www.chess.com/emboard?id=${game.id}" title="${escapeHtml(game.caption || 'chess game')}" loading="lazy" allowtransparency="true"></iframe></div>`;
      return `
    <figure class="chess-game"><span class="chess-number">immortal no. ${pad(n + 1)}</span>${board}${game.caption ? `<figcaption>${keepNames(escapeHtml(game.caption))}</figcaption>` : ''}</figure>`;
    }).join('');
}
// chess.com tells the page how tall each board is.
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://www.chess.com' || !event.data?.id || !event.data.frameHeight) return;
  const frame = document.getElementById(`chess-${event.data.id}`);
  if (frame) frame.style.height = `${Number(event.data.frameHeight) + 37}px`;
});

// ─── Pop-up ────────────────────────────────────────────────────
const dialog = document.querySelector('[data-dialog]');
const dialogBackdrop = document.querySelector('[data-dialog-backdrop]');
const dialogTitle = document.querySelector('[data-dialog-title]');
const dialogKicker = document.querySelector('[data-dialog-kicker]');
const dialogDeck = document.querySelector('[data-dialog-deck]');
const dialogDate = document.querySelector('[data-dialog-date]');
const dialogContent = document.querySelector('[data-dialog-content]');
let lastTrigger = null;

function openDetail(data, trigger) {
  if (!data || !dialog) return;
  lastTrigger = trigger || null;
  dialogKicker.textContent = data.kicker || '';
  dialogTitle.textContent = data.title || '';
  dialogDeck.innerHTML = keepNames(escapeHtml(data.deck));
  dialogDate.textContent = data.date || '';
  dialogContent.innerHTML = renderBody(data.body);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
  dialogBackdrop.hidden = false;
  document.querySelector('[data-close-dialog]')?.focus();
}

function closeDetail() {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
  document.body.classList.remove('dialog-open');
  dialogBackdrop.hidden = true;
  lastTrigger?.focus();
  lastTrigger = null;
}

document.querySelectorAll('[data-open-project]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = site.projects.find((item) => item.id === button.dataset.openProject);
    if (project) openDetail({ kicker: project.label, title: project.name, deck: project.deck || project.description, date: project.since, body: project.body }, button);
  });
});
document.querySelectorAll('[data-open-book]').forEach((button) => {
  button.addEventListener('click', () => {
    const book = site.shelf[Number(button.dataset.openBook)];
    if (!book) return;
    const stars = book.rating ? ` / ${'★'.repeat(book.rating)}${'☆'.repeat(Math.max(0, 5 - book.rating))}` : '';
    openDetail({
      kicker: `the shelf / ${book.year}${stars}`,
      title: book.title,
      deck: book.author,
      date: book.finished ? `finished ${book.finished}` : `read in ${book.year}`,
      body: book.review || '*No review yet. Finished it, still thinking about it.*',
    }, button);
  });
});
document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', closeDetail));
dialogBackdrop?.addEventListener('click', closeDetail);
dialog?.addEventListener('cancel', (event) => { event.preventDefault(); closeDetail(); });

// ─── Mobile menu ───────────────────────────────────────────────
const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
function setMenu(open) {
  header?.classList.toggle('is-open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  if (menuToggle) menuToggle.querySelector('.menu-toggle-label').textContent = open ? 'close' : 'menu';
}
menuToggle?.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && header?.classList.contains('is-open')) { setMenu(false); menuToggle.focus(); } });
document.addEventListener('click', (event) => { if (header?.classList.contains('is-open') && !header.contains(event.target)) setMenu(false); });
window.matchMedia('(min-width: 621px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

// ─── Subscribe form ────────────────────────────────────────────
const subscribeForm = document.querySelector('[data-subscribe-form]');
const formMessage = document.querySelector('[data-form-message]');
subscribeForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(subscribeForm).get('email');
  if (!email) return;
  formMessage.textContent = `You're on the list — ${email} will get the next note.`;
  subscribeForm.reset();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.removeAttribute('tabindex');
  });
});
