import { translate } from '@docusaurus/Translate';
import copy from './home.json';

/** One line of the docs home in the reader's language. `home.json` holds the English, `i18n/<locale>/code.json` the rest. */
export function homeText(key: string, values?: Record<string, string>): string {
  const id = `home.${key}`;
  const message = (copy as Record<string, string>)[id];
  if (!message) throw new Error(`Unknown docs home line: ${id}`);
  return translate({ id, message }, values);
}

export const INTRO = ['intro1', 'intro2', 'intro3', 'intro4'] as const;

export const STEPS = [
  { key: 'step1', to: '/docs/getting-started/install' },
  { key: 'step2', to: '/docs/getting-started/first-run' },
  { key: 'step3', to: '/docs/user-guide/display-and-widget' },
  { key: 'step4', to: '/docs/account-and-sync' },
] as const;

export const GUIDES = [
  { key: 'guide1', to: '/docs/user-guide/ab-loop' },
  { key: 'guide2', to: '/docs/user-guide/audio-boost' },
  { key: 'guide3', to: '/docs/user-guide/screenshots' },
  { key: 'guide4', to: '/docs/user-guide/notes-and-bookmarks' },
  { key: 'guide5', to: '/docs/user-guide/video-filters' },
  { key: 'guide6', to: '/docs/user-guide/playback-automation' },
  { key: 'guide7', to: '/docs/keyboard-shortcuts/rebinding' },
  { key: 'guide8', to: '/docs/platforms/netflix' },
  { key: 'guide9', to: '/docs/getting-started/pause-per-site' },
  { key: 'guide10', to: '/docs/compare' },
] as const;

export const QUESTIONS = ['1', '2', '3', '4', '5'] as const;

/** Every part of the docs; the titles and lines share the keys each language already has. */
export const SECTIONS = [
  { key: 'gettingStarted', to: '/docs/getting-started/install' },
  { key: 'userGuide', to: '/docs/user-guide/speed-control' },
  { key: 'keyboard', to: '/docs/keyboard-shortcuts/defaults' },
  { key: 'platforms', to: '/docs/platforms/youtube' },
  { key: 'ai', to: '/docs/ai-features' },
  { key: 'account', to: '/docs/account-and-sync' },
  { key: 'developers', to: '/docs/developers' },
  { key: 'privacy', to: '/docs/privacy-and-permissions' },
  { key: 'whiteLabel', to: '/docs/white-label' },
  { key: 'troubleshooting', to: '/docs/troubleshooting' },
  { key: 'faq', to: '/docs/faq' },
  { key: 'changelog', to: '/changelog' },
] as const;

/** How a manual block on the home is drawn: paragraphs, numbered steps, titled items, or titled links. */
export type ManualBlock =
  | { id: string; kind: 'prose'; keys: readonly string[] }
  | { id: string; kind: 'steps'; lede: string; count: number }
  | { id: string; kind: 'items'; prefix: string; count: number; lede?: string }
  | { id: string; kind: 'links'; prefix: string; lede: string; links: readonly string[] };

const TROUBLE = '/docs/troubleshooting#';

/** The manual part of the docs home, in page order. Every title and line is a `home.*` key in `home.json`. */
export const MANUAL: readonly ManualBlock[] = [
  { id: 'setup', kind: 'prose', keys: ['setup1', 'setup2', 'setup3', 'setup4'] },
  { id: 'first', kind: 'steps', lede: 'firstLede', count: 7 },
  { id: 'concepts', kind: 'items', prefix: 'concept', count: 5 },
  { id: 'keys', kind: 'prose', keys: ['keys1', 'keys2', 'keys3', 'keys4'] },
  { id: 'tabs', kind: 'links', prefix: 'tab', lede: 'tabsLede', links: [
    '/docs/user-guide/display-and-widget', '/docs/keyboard-shortcuts/rebinding', '/docs/user-guide/display-and-widget',
    '/docs/user-guide/playback-automation', '/docs/user-guide/speed-control', '/docs/user-guide/capture-and-export',
    '/docs/platforms/other-sites', '/docs/account-and-sync', '/docs/privacy-and-permissions',
    '/docs/account-and-sync', '/docs/ai-features', '/docs/platforms/youtube',
  ] },
  { id: 'account', kind: 'items', prefix: 'account', count: 5 },
  { id: 'sites', kind: 'prose', keys: ['sites1', 'sites2', 'sites3', 'sites4'] },
  { id: 'ai', kind: 'items', prefix: 'ai', count: 4, lede: 'aiLede' },
  { id: 'data', kind: 'prose', keys: ['data1', 'data2', 'data3', 'data4'] },
  { id: 'updates', kind: 'prose', keys: ['updates1', 'updates2', 'updates3'] },
  { id: 'trouble', kind: 'links', prefix: 'trouble', lede: 'troubleLede', links: [
    'the-controls-do-not-appear-on-a-site', 'a-letter-or-digit-key-does-nothing',
    'loop-audio-boost-filters-or-screenshots-are-unavailable', 'the-connect-tab-did-not-open',
    'the-code-on-the-website-is-different', 'the-connect-request-ran-out-of-time', 'connected-but-your-lists-are-empty',
    'on-firefox-an-upload-or-an-ai-run-says-firefox-needs-your-permission', 'the-speed-stops-at-4x',
    'a-netflix-or-linkedin-switch-changed-nothing', 'the-widget-still-shows-the-previous-language',
    'a-new-key-is-refused', 'your-shortcuts-are-different-on-another-device',
  ].map((anchor) => TROUBLE + anchor) },
  { id: 'glossary', kind: 'items', prefix: 'term', count: 12 },
];
