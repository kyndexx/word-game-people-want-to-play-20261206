/** Draw the bench: intro, a word in progress, and the score. */

import { judgeClasp, singleClasp } from './clasp.js';
import { TRY_LIMIT } from './round.js';
import { DICTIONARY, EXAMPLE_WORD } from './words.js';

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function hingeSvg() {
  return `<svg class="hinge" viewBox="0 0 64 28" aria-hidden="true"><rect x="1" y="7" width="24" height="14" rx="2" fill="#e4b15c"/><rect x="39" y="7" width="24" height="14" rx="2" fill="#e4b15c"/><circle cx="32" cy="14" r="7.5" fill="#f6e2b4" stroke="#24180f" stroke-width="2"/><circle cx="32" cy="14" r="2.2" fill="#24180f"/></svg>`;
}

function soundButton(state) {
  const label = state.muted ? 'Muted' : 'Mute';
  return `<button type="button" class="sound" data-act="mute">${label}</button>`;
}

function header(state, mid, right) {
  return `<header class="top"><div class="mark">CLASP</div><div class="mid">${mid}</div><div class="right">${right}</div></header>`;
}

function keys(text) {
  return `<p class="keys">${text}</p>`;
}

function spellRow(word, hot) {
  const letters = [...word].map((letter, index) => {
    const hotClass = index === hot ? ' hot' : '';
    return `<span class="${hotClass.trim()}">${esc(letter)}</span>`;
  }).join('');
  return `<div class="spell" aria-hidden="true">${letters}</div>`;
}

function chunk(text, shared) {
  const letters = [...text].map((letter, index) => {
    const keep = (shared === 'last' && index === text.length - 1) || (shared === 'first' && index === 0);
    return `<span class="tile${keep ? ' keep' : ''}">${esc(letter)}</span>`;
  }).join('');
  return `<div class="chunk">${letters}</div>`;
}

function renderGroups(left, right) {
  return `<div class="groups">${chunk(left, 'last')}${hingeSvg()}${chunk(right, 'first')}</div>`;
}

function exampleClasp() {
  const index = singleClasp(EXAMPLE_WORD, DICTIONARY);
  return judgeClasp(EXAMPLE_WORD, index, DICTIONARY);
}

function renderIntro(state) {
  const judged = exampleClasp();
  return `<main class="stage intro" data-screen="intro">
    ${header(state, hingeSvg(), '6 words')}
    <p class="twist">One letter ends the first word and starts the second.</p>
    ${spellRow(EXAMPLE_WORD, judged.index)}
    ${renderGroups(judged.left, judged.right)}
    <p class="punch">Both words keep the ${esc(judged.letter)}. Each side is a word of two letters or more.</p>
    <p class="rules">Click that letter, or press <kbd>←</kbd> <kbd>→</kbd> and <kbd>Enter</kbd>. Three tries. A miss says which side is a word. Then the score.</p>
    <button type="button" class="go" data-act="start">Start clasping</button>
    ${soundButton(state)}
  </main>`;
}

function playTiles(state) {
  const word = state.puzzles[state.index].word;
  const tiles = [...word].map((letter, index) => {
    const end = index === 0 || index === word.length - 1;
    const classes = ['tile'];
    if (end) classes.push('end');
    if (index === state.cursor) classes.push('cursor');
    if ((state.tried || []).includes(index)) classes.push('tried');
    const act = end ? 'end' : 'commit';
    const indexAttr = end ? '' : ` data-index="${index}"`;
    return `<button type="button" class="${classes.join(' ')}" data-act="${act}"${indexAttr} aria-label="${esc(letter)}">${esc(letter)}</button>`;
  }).join('');
  return `<div class="tiles" data-word="${esc(word)}" data-len="${word.length}">${tiles}</div>`;
}

function boxes(state) {
  const word = state.puzzles[state.index].word;
  const live = judgeClasp(word, state.cursor, DICTIONARY);
  const prior = (state.verdicts || []).find((item) => item.index === state.cursor);
  const judged = prior || live;
  const leftKind = prior ? (judged.leftOk ? 'yes' : 'no') : 'side';
  const rightKind = prior ? (judged.rightOk ? 'yes' : 'no') : 'side';
  const leftLabel = prior ? (judged.leftOk ? 'is a word' : 'is not a word') : 'left side';
  const rightLabel = prior ? (judged.rightOk ? 'is a word' : 'is not a word') : 'right side';
  return `<div class="boxes">
    <div class="box ${leftKind}"><b>${esc(judged.left)}</b><span>${leftLabel}</span></div>
    ${hingeSvg()}
    <div class="box ${rightKind}"><b>${esc(judged.right)}</b><span>${rightLabel}</span></div>
  </div>`;
}

function aimNote(state) {
  if (state.endsNote) return 'The clasp is an inside letter.';
  if (state.repeat) return 'Already tried. Pick another letter.';
  const left = TRY_LIMIT - state.tries;
  if (state.tries > 0) return `${left} ${left === 1 ? 'try' : 'tries'} left`;
  return 'Enter tries the marked letter.';
}

function renderAim(state) {
  const place = `${state.index + 1} of ${state.puzzles.length}`;
  return `<main class="stage play" data-screen="play">
    ${header(state, place, String(state.score))}
    <p class="prompt">Which letter do both words keep?</p>
    ${playTiles(state)}
    ${boxes(state)}
    <p class="note">${esc(aimNote(state))}</p>
    ${keys('<kbd>←</kbd> <kbd>→</kbd> move &nbsp; <kbd>Enter</kbd> clasp &nbsp; <kbd>H</kbd> how')}
    ${soundButton(state)}
  </main>`;
}

function renderResolved(state) {
  const place = `${state.index + 1} of ${state.puzzles.length}`;
  const word = state.puzzles[state.index].word;
  const judged = state.phase === 'shown' ? state.reveal : state.feedback;
  const caption = state.phase === 'shown'
    ? `Opened. ${judged.letter} clasps ${judged.left} and ${judged.right}.`
    : `${judged.letter} clasps ${judged.left} and ${judged.right}.`;
  const gain = state.phase === 'shown' ? 'Opened' : `+${state.lastPoints}`;
  return `<main class="stage resolve" data-screen="play">
    ${header(state, place, String(state.score))}
    <p class="from">${esc(word)}</p>
    ${renderGroups(judged.left, judged.right)}
    <p class="punch">${esc(caption)}</p>
    <p class="gain">${esc(gain)}</p>
    <button type="button" class="go" data-act="next">Next clasp</button>
    ${keys('<kbd>Enter</kbd> next')}
    ${soundButton(state)}
  </main>`;
}

function renderScore(state) {
  const total = state.puzzles.length;
  const summary = state.solved === total ? `All ${total} clasped` : `${state.solved} of ${total} clasped`;
  const rows = state.log.map((row) => {
    const points = row.found ? `+${row.points}` : 'opened';
    return `<li class="${row.found ? 'found' : 'opened'}"><span>${esc(row.word)}</span><span class="pair">${esc(row.left)} · ${esc(row.right)}</span><span class="pts">${points}</span></li>`;
  }).join('');
  return `<main class="stage score" data-screen="score">
    ${header(state, 'the set', '')}
    <p class="scoreline">${state.score}</p>
    <p class="summary">${summary}</p>
    <ul class="ledger">${rows}</ul>
    <button type="button" class="go" data-act="restart">Clasp again</button>
    ${keys('<kbd>Enter</kbd> clasp again &nbsp; <kbd>H</kbd> how')}
    ${soundButton(state)}
  </main>`;
}

function renderHelp(state) {
  const judged = exampleClasp();
  return `<div class="help">
    <div class="help-card">
      <h2>How a clasp works</h2>
      <p>One inside letter ends the first word and starts the second. Both words keep it.</p>
      ${renderGroups(judged.left, judged.right)}
      <p class="punch">Both words keep the ${esc(judged.letter)}.</p>
      <p class="rules">Click the letter, or press <kbd>←</kbd> <kbd>→</kbd> and <kbd>Enter</kbd>. Three tries. A miss says which side is a word.</p>
      <button type="button" class="go" data-act="help">Back</button>
    </div>
  </div>`;
}

export function render(state) {
  let screen = '';
  if (state.screen === 'intro') screen = renderIntro(state);
  else if (state.screen === 'score') screen = renderScore(state);
  else if (state.phase === 'hit' || state.phase === 'shown') screen = renderResolved(state);
  else screen = renderAim(state);
  if (!state.help || state.screen === 'intro') return screen;
  return screen.replace('</main>', `${renderHelp(state)}</main>`);
}
