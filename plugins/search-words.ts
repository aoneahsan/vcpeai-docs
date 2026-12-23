import lunr from 'lunr';

/**
 * How the docs search splits a page into words, for all ten languages.
 *
 * The search plugin picks its language rules once per build, and this site builds every language in one go, so each
 * index got the English rules: they delete letters outside A to Z ("écran" became "cran", Hindi and Russian words
 * vanished) and expect spaces between words, which Japanese and Chinese don't write. The plugin builds its indexes with
 * the same `lunr` module, so correcting the two functions here corrects every index. The browser side only splits what
 * is typed at spaces, which already suits every script.
 */

const EDGES = /^[^\p{L}\p{N}\p{M}]+|[^\p{L}\p{N}\p{M}]+$/gu;
const UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+/gu;
/** "the" and the one-letter words Arabic writes joined to it. */
const ARABIC_ARTICLE = /^(?:[وفبك]?ال|لل)(?=\p{L}{3})/u;
/** 再生速度 is two words to a dictionary and one to the person typing it, so neighbours are also indexed joined. */
const JOINED_WORDS = 3;

interface Piece {
  text: string;
  start: number;
}

const TAUGHT = Symbol.for('vcpeai-docs.search-words');
const segmenter = new Intl.Segmenter('ja', { granularity: 'word' });
const splitAtSpaces = lunr.tokenizer;

function unspacedPieces(run: string, offset: number): Piece[] {
  const words = [...segmenter.segment(run)].filter((part) => part.isWordLike);
  return words.flatMap((word, first) =>
    Array.from({ length: Math.min(JOINED_WORDS, words.length - first) }, (_, extra) => {
      const last = words[first + extra];
      return { text: run.slice(word.index, last.index + last.segment.length), start: offset + word.index };
    }),
  );
}

/** The extra words inside one space-separated word. Empty for most languages. */
function innerPieces(word: string, offset: number): Piece[] {
  const pieces = [...word.matchAll(UNSPACED)].flatMap((run) => unspacedPieces(run[0], offset + run.index));
  const bare = word.replace(EDGES, '');
  const article = ARABIC_ARTICLE.exec(bare);
  if (article) pieces.push({ text: bare.slice(article[0].length), start: offset + word.indexOf(bare) + article[0].length });
  return pieces;
}

function splitWords(obj?: null | string | object | object[], metadata?: Record<string, unknown>): lunr.Token[] {
  const tokens = splitAtSpaces(obj as string) as lunr.Token[];
  if (obj === null || obj === undefined || Array.isArray(obj)) return tokens;
  const all: Piece[] = [];
  for (const token of tokens) {
    const word = token.toString();
    const [start] = (token as unknown as { metadata: { position: [number, number] } }).metadata.position;
    all.push({ text: word, start });
    for (const piece of innerPieces(word, start)) if (piece.text !== word) all.push(piece);
  }
  return all.map(
    ({ text, start }, index) => new lunr.Token(text, { ...metadata, position: [start, text.length], index }),
  );
}

const trimEdges: lunr.PipelineFunction = (token) => token.update((text) => text.replace(EDGES, ''));

/**
 * Call before the search plugin builds an index. Docusaurus loads the config again for every language in one process;
 * a second call would wrap the first one, so it does nothing.
 */
export function teachSearchEveryScript(): void {
  if (Object.hasOwn(lunr, TAUGHT)) return;
  const tokenizer = Object.assign(splitWords, { separator: splitAtSpaces.separator });
  Object.assign(lunr, { tokenizer, trimmer: trimEdges, [TAUGHT]: true });
  // The name lunr wrote its own under, so a saved index still finds it.
  Object.assign(lunr.Pipeline, {
    registeredFunctions: {
      ...(lunr.Pipeline as unknown as { registeredFunctions: object }).registeredFunctions,
      trimmer: trimEdges,
    },
  });
  Object.assign(trimEdges, { label: 'trimmer' });
}
