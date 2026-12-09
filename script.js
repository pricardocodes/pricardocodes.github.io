const entries = {
  'attention-is-a-place': {
    kicker: 'featured / essay / 01',
    title: 'Attention is a place you can visit',
    deck: "What if focus isn't a muscle to train, but a room we learn how to enter?",
    date: 'november 26, 2026',
    content: `<p>I used to think attention was something I either had or didn't have. A little battery icon hovering somewhere behind my eyes. Full, empty, broken, recharged.</p><p>Now I think of it more like a place. A room with a door. Sometimes the room is loud and crowded. Sometimes somebody has moved all the furniture. But it is still there, waiting for a different arrangement.</p><p class="pullquote">The work is not always to concentrate harder. Sometimes it is to make the room worth entering.</p><p>This is a note about the tiny rituals that make that possible: putting the phone in another room, opening a document with no plan, taking a walk until a thought stops trying to perform. Nothing revolutionary. Just a few ways of leaving breadcrumbs back to yourself.</p>`
  },
  'the-good-enough-draft': {
    kicker: 'note / 04', title: 'The good-enough draft', deck: 'A small defence of shipping the thing before it becomes a monument.', date: 'november 19, 2026',
    content: `<p>There is a very specific kind of procrastination that looks like care. You keep polishing the edges because the centre is still asking a difficult question.</p><p>The good-enough draft is not a compromise. It is a doorway. It gets the idea into the world where it can push back, breathe, and become more precise through contact with somebody other than you.</p>`
  },
  'a-list-of-small-futures': {
    kicker: 'fragment / 07', title: 'A list of small futures', deck: 'Things I hope still exist when I am old enough to complain about the internet.', date: 'november 11, 2026',
    content: `<p>Libraries that stay open late. Notes in the margins of used books. A neighbour who knows how to fix the thing. Websites with one page and a strange little sound.</p><p>More benches. Fewer urgency fonts. People who can change their mind without turning it into a rebrand.</p>`
  },
  'making-space-for-bad-ideas': {
    kicker: 'essay / 03', title: 'Making space for bad ideas', deck: 'The weird, unmarketable, almost-embarrassing ideas are often the ones with oxygen.', date: 'october 29, 2026',
    content: `<p>Every idea arrives with a tiny committee attached. Is it useful? Is it defensible? Does it look like the sort of thing a person with a good career would make?</p><p>Bad ideas are what happens when you let the committee go home early. They are not necessarily bad at all. They are unoptimized enough to surprise you.</p>`
  },
  'building-in-public': {
    kicker: 'build log / 02', title: 'Building in public, quietly', deck: 'Notes from making a thing before I knew what the thing was for.', date: 'october 14, 2026',
    content: `<p>There is a version of building in public that turns every half-thought into a launch. This is not that.</p><p>I want to share the middle: the weird names, the wrong turns, the moment a feature becomes a question. The part where a project is less a product and more a way of finding out what you actually care about.</p>`
  },
  'the-side-quest-is-the-point': {
    kicker: 'note / 01', title: 'The side quest is the point', deck: 'On detours, rabbit holes, and the productivity of being delightfully lost.', date: 'september 30, 2026',
    content: `<p>A side quest is a question that refuses to stay in its lane. It is the article you read while researching something else, the tool you build instead of using the tool you meant to build.</p><p>Some of my favourite work started as an avoidable detour. The trick is noticing when the detour has become the destination.</p>`
  }
};

const projects = {
  lineup: { kicker: 'case study / project 01', title: 'LINEUP', deck: 'A social utility for finding and organizing pickup matches across sports in Brazil.', date: 'active / since may 2026', content: `<p>LINEUP started with a very ordinary frustration: everybody wants to play, nobody wants to be the person who organizes it.</p><p>The product is deliberately small. Find a match nearby, see who is going, fill the last spots, show up. The interesting design problem is not adding more social features — it is lowering the friction between “we should play sometime” and an actual Tuesday night.</p>` },
  'second-brain-cell': { kicker: 'experiment / project 02', title: 'THE SECOND BRAIN CELL', deck: 'A tiny AI chess coach that talks about the position like a patient friend.', date: 'active / since august 2026', content: `<p>Most chess tools are very good at telling you what the best move was. This one is interested in the more human question: what did you see, and what did you miss?</p><p>The coach uses questions, not verdicts. It is less engine room, more quiet table by the window.</p>` },
  'close-month': { kicker: 'write-up / project 03', title: 'CLOSE / MONTH', deck: 'A gentle automation that turns messy monthly transactions into a clear “what happened?” report.', date: 'paused / last touched oct 2026', content: `<p>Close / Month was an attempt to make financial admin feel less like a punishment and more like a short act of noticing.</p><p>The prototype works. The unresolved question is whether it should become a product, a personal tool, or a small open-source ritual. For now, it lives in the drawer marked “not yet”.</p>` }
};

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
  dialogKicker.textContent = data.kicker;
  dialogTitle.textContent = data.title;
  dialogDeck.textContent = data.deck;
  dialogDate.textContent = data.date;
  dialogContent.innerHTML = data.content;
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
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
  button.addEventListener('click', () => openDetail(entries[button.dataset.openEntry], button));
});
document.querySelectorAll('[data-open-project]').forEach((button) => {
  button.addEventListener('click', () => openDetail(projects[button.dataset.openProject], button));
});
document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', closeDetail));
dialogBackdrop?.addEventListener('click', closeDetail);
dialog?.addEventListener('cancel', (event) => { event.preventDefault(); closeDetail(); });

const cards = [...document.querySelectorAll('.entry-card')];
const filterButtons = [...document.querySelectorAll('[data-filter]')];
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
filterButtons.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter)));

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
