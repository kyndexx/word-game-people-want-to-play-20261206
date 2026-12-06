/** Boot Clasp, deal a run, and keep the three screens in step. */

import { judgeClasp, assertSingleClasps, singleClasp } from './clasp.js';
import { bindInput } from './input.js';
import {
  POINTS_BY_TRY,
  advance,
  aimAt,
  commitClasp,
  createRun,
  freshSeed,
  introState,
  noteEnd,
  nudgeCursor,
} from './round.js';
import { createSounds } from './sound.js';
import { render } from './view.js';
import { DICTIONARY, DRAW_SIZE, EXAMPLE_WORD, PUZZLE_WORDS } from './words.js';

const app = document.querySelector('#app');
const sounds = createSounds();
let state = introState(false);

function fit() {
  const scale = Math.min(window.innerWidth / 960, window.innerHeight / 600);
  document.documentElement.style.setProperty('--fit', String(scale));
}

function paint() {
  app.innerHTML = render(state);
}

function begin() {
  const muted = Boolean(state.muted);
  state = createRun(freshSeed(), PUZZLE_WORDS, DICTIONARY, DRAW_SIZE);
  state.muted = muted;
  sounds.setMuted(muted);
  paint();
}

function dispatch(action) {
  if (!state || state.screen === undefined) return;
  if (action.type === 'mute') {
    state.muted = !state.muted;
    sounds.setMuted(state.muted);
    paint();
    return;
  }
  if (state.help) {
    if (action.type === 'help' || action.type === 'close-help' || action.type === 'confirm') {
      state.help = false;
      paint();
    }
    return;
  }
  if (action.type === 'help') {
    if (state.screen === 'intro') return;
    state.help = true;
    paint();
    return;
  }
  if (action.type === 'close-help') return;

  if (state.screen === 'intro') {
    if (action.type === 'start' || action.type === 'confirm') begin();
    return;
  }
  if (state.screen === 'score') {
    if (action.type === 'restart' || action.type === 'confirm') begin();
    return;
  }

  if (action.type === 'aim') {
    const cursor = state.cursor;
    const ends = state.endsNote;
    const repeat = state.repeat;
    aimAt(state, action.index);
    if (state.cursor === cursor && state.endsNote === ends && state.repeat === repeat) return;
    paint();
    return;
  }
  if (action.type === 'nudge') {
    const cursor = state.cursor;
    nudgeCursor(state, action.delta);
    if (state.cursor !== cursor) sounds.play('tick');
    paint();
    return;
  }
  if (action.type === 'end') {
    noteEnd(state);
    paint();
    return;
  }
  const aiming = state.phase === 'aim' || state.phase === 'miss';
  if (action.type === 'commit' || (action.type === 'confirm' && aiming)) {
    const index = action.index === undefined ? state.cursor : action.index;
    const tries = state.tries;
    const phase = state.phase;
    commitClasp(state, index, DICTIONARY);
    if (state.phase === 'hit' && phase !== 'hit') sounds.play('hit');
    else if (state.phase === 'shown' && phase !== 'shown') sounds.play('open');
    else if (state.tries !== tries) sounds.play('miss');
    paint();
    return;
  }
  if ((action.type === 'next' || action.type === 'confirm') && (state.phase === 'hit' || state.phase === 'shown')) {
    const screen = state.screen;
    advance(state);
    if (state.screen === 'score' && screen !== 'score') sounds.play('done');
    paint();
  }
}

function puzzle(word) {
  return { word, answer: singleClasp(word, DICTIONARY) };
}

function foundRow(word, tryIndex) {
  const judged = judgeClasp(word, singleClasp(word, DICTIONARY), DICTIONARY);
  return {
    word,
    left: judged.left,
    right: judged.right,
    points: POINTS_BY_TRY[tryIndex],
    found: true,
  };
}

function openedRow(word) {
  const judged = judgeClasp(word, singleClasp(word, DICTIONARY), DICTIONARY);
  return { word, left: judged.left, right: judged.right, points: 0, found: false };
}

function basePlay(puzzles, index) {
  return {
    screen: 'play',
    puzzles,
    index,
    cursor: 1,
    tries: 0,
    tried: [],
    verdicts: [],
    phase: 'aim',
    feedback: null,
    reveal: null,
    score: 0,
    solved: 0,
    log: [],
    help: false,
    muted: false,
    lastPoints: 0,
    repeat: false,
    endsNote: false,
  };
}

function shotPlay() {
  const judged = { ...judgeClasp('MOTHER', 1, DICTIONARY), index: 1 };
  if (judged.left !== 'MO' || judged.right !== 'OTHER' || judged.leftOk || !judged.rightOk) {
    throw new Error('the mother miss no longer tells the story');
  }
  const board = basePlay(
    ['SHELF', 'MOTHER', 'PLANET', 'HISTORY', 'BEACH', 'SEASON'].map(puzzle),
    1,
  );
  board.cursor = 1;
  board.tries = 1;
  board.tried = [1];
  board.verdicts = [judged];
  board.phase = 'miss';
  board.feedback = judged;
  board.score = 150;
  board.solved = 1;
  board.log = [foundRow('SHELF', 0)];
  return board;
}

function shotSplit() {
  const judged = judgeClasp('HISTORY', singleClasp('HISTORY', DICTIONARY), DICTIONARY);
  if (!judged.held || judged.left !== 'HIS' || judged.right !== 'STORY') {
    throw new Error('history no longer clasps his and story');
  }
  const board = basePlay(
    ['BEACH', 'SHELF', 'PLANET', 'HISTORY', 'MOTHER', 'SEASON'].map(puzzle),
    3,
  );
  board.phase = 'hit';
  board.feedback = judged;
  board.cursor = judged.index;
  board.score = 600;
  board.solved = 4;
  board.lastPoints = 150;
  board.log = [foundRow('BEACH', 0), foundRow('SHELF', 0), foundRow('PLANET', 0), foundRow('HISTORY', 0)];
  return board;
}

function shotScore() {
  const log = [
    foundRow('BEACH', 0),
    foundRow('SHELF', 0),
    foundRow('PLANET', 1),
    openedRow('BRAND'),
    foundRow('HISTORY', 0),
    foundRow('SEASON', 0),
  ];
  const score = log.reduce((sum, row) => sum + row.points, 0);
  const solved = log.filter((row) => row.found).length;
  return {
    screen: 'score',
    puzzles: log.map((row) => puzzle(row.word)),
    log,
    score,
    solved,
    help: false,
    muted: false,
  };
}

function readShot() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === 'play') return shotPlay();
  if (shot === 'split') return shotSplit();
  if (shot === 'score') return shotScore();
  return introState(false);
}

function boot() {
  fit();
  window.addEventListener('resize', fit);
  try {
    assertSingleClasps([EXAMPLE_WORD, ...PUZZLE_WORDS], DICTIONARY);
    state = readShot();
  } catch (error) {
    app.textContent = error.message;
    return;
  }
  if (new URLSearchParams(window.location.search).get('shot')) document.body.classList.add('shot');
  sounds.setMuted(Boolean(state.muted));
  bindInput(app, dispatch);
  paint();
}

boot();
