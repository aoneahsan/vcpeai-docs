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
