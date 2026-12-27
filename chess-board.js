// The chess boards: replays each game's PGN from content.js on a board in the
// site's own style. script.js puts an empty [data-chess-viewer] where each
// board goes; this file fills it in.
import { Chess } from './assets/vendor/chess.js';

const site = window.PRIWORLD || {};
const games = site.chess || [];
const me = String(site.chessUsername || '').toLowerCase();
const FILES = 'abcdefgh';
const pieceName = { k: 'K', q: 'Q', r: 'R', b: 'B', n: 'N', p: 'P' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// FEN → { e4: 'wP', ... }
function placement(fen) {
  const board = {};
  fen.split(' ')[0].split('/').forEach((row, r) => {
    let file = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { file += Number(ch); continue; }
      board[FILES[file] + (8 - r)] = (ch === ch.toUpperCase() ? 'w' : 'b') + pieceName[ch.toLowerCase()];
      file += 1;
    }
  });
  return board;
}

function viewer(el, game) {
  const chess = new Chess();
  try { chess.loadPgn(game.pgn); } catch (error) {
    el.innerHTML = '<p class="chess-error">this game\'s pgn could not be read. check it in content.js.</p>';
    return;
  }
  const head = chess.getHeaders();
  const moves = chess.history({ verbose: true });
  const fens = [moves.length ? moves[0].before : chess.fen(), ...moves.map((move) => move.after)];
  let ply = 0;
  let timer = null;

  const date = String(head.Date || '').replace(/\?/g, '').replace(/\.+$/, '').split('.').reverse().join(' / ');
  // Me first, then the opponent; each with the king of their colour.
  const meColor = me && String(head.Black || '').toLowerCase() === me ? 'Black' : 'White';
  const oppColor = meColor === 'White' ? 'Black' : 'White';
  const player = (color) => `<span class="cg-player"><span class="cg-king"><img src="./assets/pieces/${color[0].toLowerCase()}K.svg" alt="" /></span><strong>${esc(head[color] || '?')}</strong>${head[`${color}Elo`] ? `<span class="cg-elo">${esc(head[`${color}Elo`])}</span>` : ''}<span class="cg-side">${color.toLowerCase()}</span></span>`;
  // How it ended, from my side: "won by checkmate", "lost", "draw"...
  const mine = meColor === 'White' ? '1-0' : '0-1';
  let outcome = head.Result === '1/2-1/2' ? 'draw' : head.Result === mine ? 'won' : /^(1-0|0-1)$/.test(head.Result || '') ? 'lost' : '';
  if (outcome && outcome !== 'draw') {
    const how = moves.length && moves[moves.length - 1].san.endsWith('#') ? 'checkmate'
      : (String(head.Termination || '').match(/won (by .+)$/i) || [])[1]?.replace(/^by /i, '');
    if (how) outcome += ` by ${how}`;
  }
  const [base, increment] = String(head.TimeControl || '').split('+').map(Number);
  const clock = base > 0 ? `${base >= 60 ? `${Math.round(base / 60)} min` : `${base} s`}${increment ? ` + ${increment}` : ''}` : '';
  const meta = [date, clock, outcome].filter(Boolean).join(' · ');
  el.insertAdjacentHTML('beforebegin', `<header class="cg-head"><div class="cg-players">${player(meColor)}<em>vs.</em>${player(oppColor)}</div>${meta ? `<p class="cg-meta">${esc(meta)}</p>` : ''}</header>`);

  let flipped = game.flip ?? meColor === 'Black';
  let rows = '';
  for (let i = 0; i < moves.length; i += 2) {
    rows += `<li><span class="move-no">${i / 2 + 1}.</span><button type="button" data-ply="${i + 1}">${esc(moves[i].san)}</button>${moves[i + 1] ? `<button type="button" data-ply="${i + 2}">${esc(moves[i + 1].san)}</button>` : ''}</li>`;
  }
  el.innerHTML = `
    <div class="cv-body">
      <div class="cv-board-wrap"><div class="cv-board" role="img"></div></div>
      <div class="cv-side">
        <ol class="cv-moves">${rows || '<li class="cv-empty">no moves</li>'}</ol>
        <div class="cv-controls">
          <button type="button" data-go="start" aria-label="first move">⏮</button>
          <button type="button" data-go="back" aria-label="previous move">←</button>
          <button type="button" data-go="play" class="cv-play" aria-label="play">play</button>
          <button type="button" data-go="next" aria-label="next move">→</button>
          <button type="button" data-go="end" aria-label="last move">⏭</button>
          <button type="button" data-go="flip" aria-label="flip the board">flip</button>
        </div>
      </div>
    </div>`;
  el.tabIndex = 0;
  const boardEl = el.querySelector('.cv-board');
  const list = el.querySelector('.cv-moves');
  const playButton = el.querySelector('.cv-play');

  function draw() {
    const board = placement(fens[ply]);
    const last = moves[ply - 1];
    const ranks = flipped ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
    const files = flipped ? [...FILES].reverse() : [...FILES];
    let html = '';
    ranks.forEach((rank, r) => files.forEach((file, f) => {
      const square = file + rank;
      const dark = (FILES.indexOf(file) + rank) % 2 === 0;
      const hit = last && (last.from === square || last.to === square);
      const piece = board[square];
      html += `<div class="cv-sq ${dark ? 'dark' : 'light'}${hit ? ' last' : ''}">`
        + (f === 0 ? `<span class="cv-rank">${rank}</span>` : '')
        + (r === 7 ? `<span class="cv-file">${file}</span>` : '')
        + (piece ? `<img src="./assets/pieces/${piece}.svg" alt="" draggable="false" />` : '')
        + '</div>';
    }));
    boardEl.innerHTML = html;
    boardEl.setAttribute('aria-label', ply ? `position after ${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'} ${moves[ply - 1].san}` : 'starting position');
    list.querySelectorAll('[data-ply]').forEach((button) => {
      const on = Number(button.dataset.ply) === ply;
      button.classList.toggle('is-current', on);
      if (on) {
        const top = button.offsetTop - list.offsetTop;
        if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - button.offsetHeight) list.scrollTop = top - list.clientHeight / 2;
      }
    });
    if (ply === 0) list.scrollTop = 0;
  }
  function stop() { clearInterval(timer); timer = null; playButton.textContent = 'play'; playButton.setAttribute('aria-label', 'play'); }
  function go(target) {
    if (target !== 'play' && target !== 'flip') stop();
    if (target === 'start') ply = 0;
    else if (target === 'end') ply = moves.length;
    else if (target === 'back') ply = Math.max(0, ply - 1);
    else if (target === 'next') ply = Math.min(moves.length, ply + 1);
    else if (target === 'flip') flipped = !flipped;
    else if (target === 'play') {
      if (timer) { stop(); return; }
      if (ply >= moves.length) ply = 0;
      playButton.textContent = 'pause'; playButton.setAttribute('aria-label', 'pause');
      timer = setInterval(() => { if (ply >= moves.length) { stop(); return; } ply += 1; draw(); }, 900);
    } else ply = Math.max(0, Math.min(moves.length, Number(target)));
    draw();
  }
  el.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) go(button.dataset.go || button.dataset.ply);
  });
  el.addEventListener('keydown', (event) => {
    const key = { ArrowLeft: 'back', ArrowRight: 'next', Home: 'start', End: 'end' }[event.key];
    if (key) { event.preventDefault(); go(key); }
  });
  draw();
}

document.querySelectorAll('[data-chess-viewer]').forEach((el) => {
  const game = games[Number(el.dataset.chessViewer)];
  if (game?.pgn) viewer(el, game);
});
