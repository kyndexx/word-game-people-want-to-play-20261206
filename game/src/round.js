/** A six-word run: three tries, a score, and the bench log. */

import { judgeClasp, singleClasp } from './clasp.js';

export const TRY_LIMIT = 3;
export const POINTS_BY_TRY = Object.freeze([150, 80, 40]);

export function freshSeed() {
  return Math.floor(Math.random() * 0x7fffffff) + 1;
}

export function shuffle(list, seed) {
  const copy = list.slice();
  let state = seed >>> 0 || 1;
  for (let index = copy.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const swap = state % (index + 1);
    const held = copy[index];
    copy[index] = copy[swap];
    copy[swap] = held;
  }
  return copy;
}

function firstCursor(word) {
  return 1;
}

function puzzleOf(word, dictionary) {
  return { word, answer: singleClasp(word, dictionary) };
}

export function introState(muted = false) {
  return { screen: 'intro', muted: Boolean(muted), help: false };
}

export function createRun(seed, puzzleWords, dictionary, drawSize) {
  if (puzzleWords.length < drawSize) throw new Error('not enough clasp words');
  const picked = shuffle(puzzleWords, seed).slice(0, drawSize);
  picked.sort((a, b) => a.length - b.length || a.localeCompare(b));
  const puzzles = picked.map((word) => puzzleOf(word, dictionary));
  return {
    screen: 'play',
    seed,
    puzzles,
    index: 0,
    cursor: firstCursor(puzzles[0].word),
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

function current(state) {
  return state.puzzles[state.index];
}

export function aimAt(state, index) {
  if (state.screen !== 'play' || state.help) return state;
  if (state.phase === 'hit' || state.phase === 'shown') return state;
  const word = current(state).word;
  if (index <= 0 || index >= word.length - 1) return state;
  if (state.cursor === index && !state.endsNote && !state.repeat) return state;
  state.cursor = index;
  state.endsNote = false;
  state.repeat = false;
  return state;
}

export function nudgeCursor(state, delta) {
  if (state.screen !== 'play' || state.help) return state;
  if (state.phase === 'hit' || state.phase === 'shown') return state;
  const word = current(state).word;
  let next = state.cursor + delta;
  if (next < 1) next = 1;
  if (next > word.length - 2) next = word.length - 2;
  return aimAt(state, next);
}

export function noteEnd(state) {
  if (state.screen !== 'play' || state.help) return state;
  if (state.phase === 'hit' || state.phase === 'shown') return state;
  state.endsNote = true;
  state.repeat = false;
  return state;
}

export function commitClasp(state, index, dictionary) {
  if (state.screen !== 'play' || state.help) return state;
  if (state.phase === 'hit' || state.phase === 'shown') return state;
  const puzzle = current(state);
  if (index <= 0 || index >= puzzle.word.length - 1) return noteEnd(state);
  state.cursor = index;
  state.endsNote = false;
  if (state.verdicts.some((item) => item.index === index)) {
    state.repeat = true;
    return state;
  }
  state.repeat = false;
  const judged = { ...judgeClasp(puzzle.word, index, dictionary), index };
  state.feedback = judged;
  state.tried.push(index);
  if (judged.held) {
    const points = POINTS_BY_TRY[Math.min(state.tries, POINTS_BY_TRY.length - 1)];
    state.score += points;
    state.solved += 1;
    state.lastPoints = points;
    state.phase = 'hit';
    state.log.push({
      word: puzzle.word,
      left: judged.left,
      right: judged.right,
      points,
      found: true,
    });
    return state;
  }
  state.verdicts.push(judged);
  state.tries += 1;
  if (state.tries >= TRY_LIMIT) {
    const answer = judgeClasp(puzzle.word, puzzle.answer, dictionary);
    state.phase = 'shown';
    state.reveal = answer;
    state.lastPoints = 0;
    state.log.push({
      word: puzzle.word,
      left: answer.left,
      right: answer.right,
      points: 0,
      found: false,
    });
  } else {
    state.phase = 'miss';
  }
  return state;
}

export function advance(state) {
  if (state.phase !== 'hit' && state.phase !== 'shown') return state;
  if (state.index + 1 >= state.puzzles.length) {
    state.screen = 'score';
    return state;
  }
  state.index += 1;
  state.tries = 0;
  state.tried = [];
  state.verdicts = [];
  state.phase = 'aim';
  state.feedback = null;
  state.reveal = null;
  state.lastPoints = 0;
  state.repeat = false;
  state.endsNote = false;
  state.cursor = firstCursor(current(state).word);
  return state;
}
