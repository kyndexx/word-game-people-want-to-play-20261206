/** The clasp rule: one inside letter ends a word and starts another. */

export function sidesAt(word, index) {
  const text = word.toUpperCase();
  return {
    index,
    letter: text[index],
    left: text.slice(0, index + 1),
    right: text.slice(index),
  };
}

export function isDictionaryWord(text, dictionary) {
  return dictionary.has(String(text).toLowerCase());
}

/** Inside letters only. The first and last cannot be a clasp. */
export function isInside(word, index) {
  return index > 0 && index < word.length - 1;
}

export function judgeClasp(word, index, dictionary) {
  const sides = sidesAt(word, index);
  const leftOk = isDictionaryWord(sides.left, dictionary);
  const rightOk = isDictionaryWord(sides.right, dictionary);
  return { ...sides, leftOk, rightOk, held: leftOk && rightOk };
}

export function claspIndices(word, dictionary) {
  const found = [];
  for (let index = 1; index < word.length - 1; index += 1) {
    if (judgeClasp(word, index, dictionary).held) found.push(index);
  }
  return found;
}

export function singleClasp(word, dictionary) {
  const found = claspIndices(word, dictionary);
  if (found.length !== 1) {
    throw new Error(`${word} should clasp in one place, found ${found.length}`);
  }
  return found[0];
}

export function assertSingleClasps(words, dictionary) {
  for (const word of words) singleClasp(word, dictionary);
}
