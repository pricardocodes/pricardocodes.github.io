// Renders the archive, projects and "right now" list from content.js.
// To change what the site says, edit content.js, not this file.

const site = Object.assign({ now: [], archive: [], projects: [], shelf: [] }, window.PRIWORLD);

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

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
  return String(source || '').trim().split(/\n\s*\n/).map((block) => {
    const text = block.trim();
    const image = text.match(/^!\[(.*?)\]\((.+?)\)$/);
    if (image) {
      const [, caption, src] = image;
      return `<figure class="dialog-figure"><img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" loading="lazy" />${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`;
    }
    if (text.startsWith('## ')) return `<h3>${inline(text.slice(3))}</h3>`;
    if (text.startsWith('>')) return `<p class="pullquote">${inline(text.replace(/^>\s?/gm, ''))}</p>`;
    return `<p>${inline(text).replace(/\n/g, '<br />')}</p>`;
  }).join('');
}

const pad = (n) => String(n).padStart(2, '0');

// ─── Now ───────────────────────────────────────────────────────
const nowList = document.querySelector('[data-now-list]');
if (nowList) {
  nowList.innerHTML = site.now.map((item) => `
    <div class="now-item"><span class="now-label">${escapeHtml(item.label)}</span><strong>${escapeHtml(item.title)}</strong>${item.detail ? `<span class="now-detail">${escapeHtml(item.detail)}</span>` : ''}</div>`).join('');
}

// ─── Archive ───────────────────────────────────────────────────
function decorHtml(entry) {
  const text = entry.decorText;
  switch (entry.decor) {
    case 'stamp': return `<span class="entry-stamp">${lines(text || 'send\nit')}</span>`;
    case 'pencil': return '<span class="entry-pencil">✎</span>';
    case 'scribble': return `<div class="entry-scribble">${lines(text || 'hmm')}</div>`;
    case 'progress': return `<div class="entry-progress"><span style="width: ${Math.max(0, Math.min(100, Number(text) || 0))}%"></span></div>`;
    case 'question': return '<span class="entry-question">?</span>';
    default: return '';
  }
}

const archiveGrid = document.querySelector('[data-archive-grid]');
const featuredEntry = site.archive.find((entry) => entry.featured);
if (archiveGrid) {
  archiveGrid.innerHTML = site.archive.map((entry, i) => {
    const meta = `<div class="entry-meta"><span class="entry-type">${escapeHtml(entry.label || entry.type)}</span><span>${escapeHtml(entry.date)}</span></div>`;
    const open = `<button class="entry-link" data-open-entry="${escapeHtml(entry.id)}">${escapeHtml(entry.button || 'read the piece')} <span>↗</span></button>`;
    const image = entry.image ? `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.imageAlt || '')}" loading="lazy" />` : '';

    if (entry === featuredEntry) {
      const visual = image
        ? `<div class="entry-visual visual-photo">${image}<span class="visual-number">${pad(i + 1)}</span></div>`
        : `<div class="entry-visual visual-yellow"><span class="visual-number">${pad(i + 1)}</span><span class="visual-word">${lines(entry.bigWord || 'STAY\nCURIOUS')}</span><span class="visual-doodle">↗</span></div>`;
      return `<article class="feature-entry entry-card" data-type="${escapeHtml(entry.type)}">${visual}<div class="entry-body">${meta}<h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.summary)}</p>${open}</div></article>`;
    }

    const color = ['red', 'paper', 'blue', 'green', 'dark'].includes(entry.color) ? entry.color : 'paper';
    const cover = image ? `<div class="entry-cover">${image}</div>` : '';
    return `<article class="entry-card small-entry entry-${color}${image ? ' has-cover' : ''}" data-type="${escapeHtml(entry.type)}">${cover}<div class="entry-body">${meta}<h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.summary)}</p>${open}</div>${decorHtml(entry)}</article>`;
  }).join('');
}

// Filter buttons with automatic counts.
const filterBar = document.querySelector('[data-filter-bar]');
const filterTypes = [['all', 'all'], ['essay', 'essays'], ['note', 'notes'], ['fragment', 'fragments'], ['log', 'logs']];
if (filterBar) {
  filterBar.innerHTML = '<span class="filter-label">sort by</span>' + filterTypes.map(([type, name]) => {
    const count = type === 'all' ? site.archive.length : site.archive.filter((entry) => entry.type === type).length;
    return `<button class="filter-button${type === 'all' ? ' is-active' : ''}" data-filter="${type}" aria-pressed="${type === 'all'}">${name} <span>${pad(count)}</span></button>`;
  }).join('');
}
const archiveCount = document.querySelector('[data-archive-count]');
if (archiveCount) archiveCount.textContent = `${pad(site.archive.length)} entries / and counting`;

// ─── Projects ──────────────────────────────────────────────────
const statusNames = { active: 'active', paused: 'paused', shipped: 'shipped', idea: 'incoming' };
const projectList = document.querySelector('[data-project-list]');
if (projectList) {
  projectList.innerHTML = site.projects.map((project, i) => {
    const status = statusNames[project.status] ? project.status : 'idea';
    const tags = (project.tags || []).length ? `<div class="project-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>` : '';
    const main = `<div class="project-index">${pad(i + 1)}</div><div class="project-main"><div class="project-title-line"><h3>${escapeHtml(project.name)}</h3><span class="status-tag ${status}">${statusNames[status]}</span></div><p>${escapeHtml(project.description)}</p>${tags}</div>`;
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
if (shelfSummary) shelfSummary.textContent = 'Everything I finished, in the order I read it. Pick a spine to see what I thought. A ribbon means there’s a review.';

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
  dialogDeck.textContent = data.deck || '';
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

document.querySelectorAll('[data-open-entry]').forEach((button) => {
  button.addEventListener('click', () => {
    const entry = site.archive.find((item) => item.id === button.dataset.openEntry);
    if (entry) openDetail({ kicker: entry.label, title: entry.title, deck: entry.summary, date: entry.fullDate || entry.date, body: entry.body }, button);
  });
});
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

// ─── Filters ───────────────────────────────────────────────────
const cards = [...document.querySelectorAll('.entry-card')];
const emptyState = document.querySelector('[data-empty-state]');
function applyFilter(filter) {
  let visible = 0;
  cards.forEach((card) => {
    const show = filter === 'all' || card.dataset.type === filter;
    card.classList.toggle('is-hidden', !show);
    if (show) visible += 1;
  });
  if (emptyState) emptyState.hidden = visible !== 0;
  document.querySelectorAll('.filter-button').forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter)));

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
