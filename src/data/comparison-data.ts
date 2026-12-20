/**
 * The facts the "Moving from ..." guides print about other extensions, taken from the website's comparison data.
 *
 * `yarn compare:data` runs before every build. With the website checked out beside these docs it rewrites
 * `src/data/competitors.json` from that file and stamps the check date into each guide's front matter, in every
 * language, so one refresh there plus a rebuild here updates all ten. Without the website, the committed copy is
 * built as it is.
 *
 * Only what a guide prints is copied: names, prices, the yes and no of each row, their sources and dates. The result
 * is checked before it is written, so a half-finished refresh stops the build instead of publishing an undated or
 * unsourced fact.
 *
 *   yarn compare:data            write the copy and the front matter dates
 *   yarn compare:data --check    write nothing; fail when the copy or a front matter date differs
 *   yarn compare:data --built    after a build: fail when a built guide does not show the copy's facts
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const LOCALES = ['en', 'zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];
export type Status = 'yes' | 'no' | 'partial' | 'not-stated';
/** The limit one of our own rows carries, by the name of its sentence in the component. */
export type Limit = 'account' | 'history' | 'website' | 'facebook';

export interface Price {
  plan: string;
  amount: number | null;
  currency: string | null;
  period: string | null;
  /** The plan's terms, in each language the website has them in. */
  note?: Partial<Record<Locale, string>>;
  source: string;
  checkedOn: string;
}
export interface Fact {
  status: Status;
  source?: string;
  checkedOn?: string;
}
export interface Rival {
  slug: string;
  name: string;
  officialUrl: string;
  lastChecked: string;
  /** Its own pages could not be read, so it has no guide and no rows. */
  gone: boolean;
  prices: Price[];
  features: Record<string, Fact>;
}
export interface Comparison {
  lastChecked: string;
  /** Each check date as it is written in each language. */
  days: Record<string, Record<Locale, string>>;
  features: { key: string; label: string }[];
  ours: Record<string, { status: Status; limit?: Limit }>;
  competitors: Rival[];
}

interface SourcePrice extends Omit<Price, 'note'> { note?: string }
interface SourceRival extends Omit<Rival, 'gone' | 'prices'> { note?: string; prices: SourcePrice[] }
interface Source {
  lastChecked: string;
  features: { key: string; label: string }[];
  ours: { features: Record<string, { status: Status }> };
  competitors: SourceRival[];
}
type WebsiteWords = { comparisonHub?: Record<string, { prices?: { note?: string }[] }> };

/** The limits our own rows state, the same five the website prints beside its yes or no. */
const OUR_LIMITS: Record<string, Limit> = {
  loop: 'account',
  filters: 'account',
  history: 'history',
  flashcards: 'website',
  facebook: 'facebook',
};
const STATUSES = new Set(['yes', 'no', 'partial', 'not-stated']);
const PERIODS = new Set(['month', 'year', 'forever', 'one-time']);
const isDay = (value: unknown): boolean => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(Date.parse(String(value)));
const isHttps = (value: unknown): boolean => /^https:\/\/\S+$/.test(String(value));

/** `2026-12-20` as each language writes a calendar day. Fixed here so the server and the browser print the same text. */
export function dayIn(day: string, locale: Locale): string {
  const date = new Date(`${day}T00:00:00Z`);
  const part = (options: Intl.DateTimeFormatOptions, tag: string = locale): string =>
    new Intl.DateTimeFormat(tag, { timeZone: 'UTC', ...options }).format(date);
  const [year, month, dayOfMonth] = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()];
  switch (locale) {
    case 'ja':
    case 'zh-Hans':
      return `${year} 年 ${month} 月 ${dayOfMonth} 日`;
    case 'ru':
      return `${part({ day: 'numeric', month: 'long' })} ${year} года`;
    case 'ur':
      return `${dayOfMonth} ${part({ month: 'long' })} ${year}`;
    case 'ar':
      return `${dayOfMonth} ${part({ month: 'long' }, 'ar-u-nu-latn')} ${year}`;
    case 'hi':
      return `${dayOfMonth} ${part({ month: 'long' })} ${year}`;
    default:
      return part({ dateStyle: 'long' });
  }
}

/** The price as their page gives it: "$19.2", never rounded or converted. */
export function amountText(price: Pick<Price, 'amount' | 'currency'>): string | null {
  if (price.amount === null) return null;
  return price.currency === 'USD' ? `$${price.amount}` : `${price.currency ?? ''} ${price.amount}`.trim();
}

/**
 * Everything in a comparison copy that could mislead a reader.
 *
 * @param data - the copy the guides read
 * @returns the problems found, empty when every fact is dated, sourced and complete
 */
export function comparisonProblems(data: Comparison): string[] {
  const problems: string[] = [];
  const today = new Date().toISOString().slice(0, 10);
  const dated = (day: string | undefined, where: string): void => {
    if (!isDay(day) || String(day) > today) problems.push(`${where}: "${day}" is not a past date`);
    else if (LOCALES.some((locale) => !data.days[String(day)]?.[locale])) problems.push(`${where}: ${day} is not written out in every language`);
  };
  dated(data.lastChecked, 'the file');
  const oldest = data.competitors.map((rival) => rival.lastChecked).sort()[0];
  if (data.lastChecked !== oldest) problems.push(`the file: its date ${data.lastChecked} is not the oldest check, ${oldest}`);
  if (new Set(data.competitors.map((rival) => rival.slug)).size !== data.competitors.length) problems.push('a slug is used twice');
  for (const { key } of data.features) if (!STATUSES.has(data.ours[key]?.status ?? '')) problems.push(`ours: no answer for "${key}"`);
  for (const rival of data.competitors) {
    dated(rival.lastChecked, rival.slug);
    if (!rival.name) problems.push(`${rival.slug}: no name`);
    if (!isHttps(rival.officialUrl)) problems.push(`${rival.slug}: no official URL`);
    if (rival.prices.length === 0) problems.push(`${rival.slug}: no price row`);
    for (const price of rival.prices) {
      const where = `${rival.slug}, ${price.plan}`;
      dated(price.checkedOn, where);
      if (!isHttps(price.source)) problems.push(`${where}: no source`);
      if (price.amount === null ? price.period !== null : price.amount < 0 || price.currency !== 'USD' || !PERIODS.has(price.period ?? ''))
        problems.push(`${where}: ${price.amount} ${price.currency} a ${price.period} is not a price this page can print`);
      if (price.note && !price.note.en) problems.push(`${where}: its terms have no English`);
    }
    for (const { key } of data.features) {
      const fact = rival.features[key];
      if (!fact || !STATUSES.has(fact.status)) problems.push(`${rival.slug}: no answer for "${key}"`);
      else if (fact.status !== 'not-stated') {
        if (!isHttps(fact.source)) problems.push(`${rival.slug}: "${key}" has no source`);
        dated(fact.checkedOn, `${rival.slug}, ${key}`);
      }
    }
    const stated = Object.values(rival.features).some((fact) => fact.status !== 'not-stated');
    if (rival.gone && stated) problems.push(`${rival.slug}: marked unreadable, yet it has a row`);
  }
  return problems;
}

/** The printable part of the website's file, with each plan's terms in the languages the website has. */
export function printable(source: Source, words: Partial<Record<Locale, WebsiteWords>>): Comparison {
  const competitors = source.competitors.map((rival): Rival => ({
    slug: rival.slug,
    name: rival.name,
    officialUrl: rival.officialUrl,
    lastChecked: rival.lastChecked,
    gone: Boolean(rival.note) && Object.values(rival.features).every((fact) => fact.status === 'not-stated'),
    prices: rival.prices.map((price, index): Price => {
      // "Not stated ..." is what the price cell already says; it is not a term of the plan.
      const english = price.note && !price.note.startsWith('Not stated') ? price.note : undefined;
      const note = english
        ? Object.fromEntries(LOCALES.flatMap((locale) => {
            const text = locale === 'en' ? english : words[locale]?.comparisonHub?.[rival.slug]?.prices?.[index]?.note;
            return text ? [[locale, text]] : [];
          }))
        : undefined;
      return {
        plan: price.plan,
        amount: price.amount,
        currency: price.currency,
        period: price.period,
        ...(note ? { note } : {}),
        source: price.source,
        checkedOn: price.checkedOn,
      };
    }),
    features: Object.fromEntries(source.features.map(({ key }) => {
      const fact = rival.features[key];
      return [key, {
        status: fact?.status ?? ('' as Status),
        ...(fact?.source ? { source: fact.source } : {}),
        ...(fact?.checkedOn ? { checkedOn: fact.checkedOn } : {}),
      }];
    })),
  }));
  const used = new Set([source.lastChecked, ...competitors.flatMap((rival) => [
    rival.lastChecked,
    ...rival.prices.map((price) => price.checkedOn),
    ...Object.values(rival.features).flatMap((fact) => (fact.checkedOn ? [fact.checkedOn] : [])),
  ])]);
  return {
    lastChecked: source.lastChecked,
    days: Object.fromEntries([...used].filter(isDay).sort().map((day) => [
      day,
      Object.fromEntries(LOCALES.map((locale) => [locale, dayIn(day, locale)])) as Record<Locale, string>,
    ])),
    features: source.features.map(({ key, label }) => ({ key, label })),
    ours: Object.fromEntries(source.features.map(({ key }) => [key, {
      status: source.ours.features[key]?.status ?? ('' as Status),
      ...(OUR_LIMITS[key] ? { limit: OUR_LIMITS[key] } : {}),
    }])),
    competitors,
  };
}

const guidesDir = (siteDir: string, locale: Locale): string => (locale === 'en'
  ? path.join(siteDir, 'docs', 'compare')
  : path.join(siteDir, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current', 'compare'));

/** A guide's front matter with the day its facts were checked: the page date, and the date its description ends on. */
export function stamped(text: string, day: string): string {
  const end = text.indexOf('\n---', 4);
  if (!text.startsWith('---\n') || end === -1) return text;
  const head = text.slice(0, end)
    .replace(/^(description:.*?)\d{4}-\d{2}-\d{2}/m, `$1${day}`)
    .replace(/^(last_update:\n\s+date:\s*)\d{4}-\d{2}-\d{2}/m, `$1${day}`);
  return head + text.slice(end);
}

/** Every guide file with the day it must carry: a rival's own check day, and the oldest one for the list page. */
function guideDays(siteDir: string, data: Comparison): { file: string; day: string }[] {
  return LOCALES.flatMap((locale) => {
    const dir = guidesDir(siteDir, locale);
    if (!existsSync(dir)) return [];
    return readdirSync(dir).filter((name) => name.endsWith('.mdx')).map((name) => {
      const slug = name.slice(0, -'.mdx'.length);
      const day = slug === 'index' ? data.lastChecked : data.competitors.find((rival) => rival.slug === slug)?.lastChecked;
      if (!day) throw new Error(`${path.join(dir, name)}: no extension "${slug}" in the comparison data`);
      return { file: path.join(dir, name), day };
    });
  });
}

/** What a built guide must show for the copy to have reached it. */
function builtProblems(siteDir: string, data: Comparison): string[] {
  const problems: string[] = [];
  const escaped = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const locale of LOCALES) {
    const root = path.join(siteDir, 'build', locale === 'en' ? '' : locale, 'docs', 'compare');
    const read = (slug: string): string | null => {
      const file = path.join(root, slug, 'index.html');
      if (existsSync(file)) return readFileSync(file, 'utf8');
      problems.push(`${locale}: ${path.relative(siteDir, file)} was not built`);
      return null;
    };
    const list = read('');
    if (list && !list.includes(data.days[data.lastChecked]![locale])) problems.push(`${locale}, the list: no check date ${data.lastChecked}`);
    for (const rival of data.competitors.filter((entry) => !entry.gone)) {
      const html = read(rival.slug);
      if (!html) continue;
      const where = `${locale}, ${rival.slug}`;
      const tables = html.match(/<table[\s\S]*?<\/table>/g) ?? [];
      if (tables.length !== 2) problems.push(`${where}: ${tables.length} tables, not the price table and the rows`);
      const [prices = '', rows = ''] = tables;
      if (!html.includes(data.days[rival.lastChecked]![locale])) problems.push(`${where}: no check date ${rival.lastChecked}`);
      for (const price of rival.prices) {
        const amount = amountText(price);
        if (amount && !new RegExp(`${amount.replace(/[$.]/g, '\\$&')}(?![\\d.])`).test(prices)) problems.push(`${where}: ${price.plan} does not show ${amount}`);
        const note = price.note?.[locale] ?? price.note?.en;
        if (note && !prices.includes(escaped(note))) problems.push(`${where}: ${price.plan} does not show its terms`);
      }
      const stated = Object.values(rival.features).filter((fact) => fact.status !== 'not-stated');
      const drawn = (rows.match(/<tr/g) ?? []).length - 1;
      if (drawn !== stated.length) problems.push(`${where}: ${drawn} rows drawn for ${stated.length} stated facts`);
      const sources = [...rival.prices.map((price) => price.source), ...stated.map((fact) => fact.source ?? '')];
      // The built pages are minified, so an attribute may or may not be quoted.
      const attribute = (tag: string, name: string): string =>
        (new RegExp(`\\s${name}=(?:"([^"]*)"|([^\\s>]+))`).exec(tag)?.slice(1).find(Boolean) ?? '').replace(/&amp;/g, '&');
      const anchors = (prices + rows).match(/<a\s[^>]*>/g) ?? [];
      for (const source of new Set(sources)) {
        const found = anchors.filter((tag) => attribute(tag, 'href') === source);
        if (found.length === 0) problems.push(`${where}: no link to ${source}`);
        else if (found.some((tag) => !attribute(tag, 'rel').split(' ').includes('nofollow'))) problems.push(`${where}: the link to ${source} is followed`);
      }
    }
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
  const copy = path.join(siteDir, 'src', 'data', 'competitors.json');
  const website = path.join(siteDir, '..', 'video-controls-plus-extension');
  const hub = process.env.COMPARISON_HUB_JSON ?? path.join(website, 'docs', 'comparison-hub', 'competitors.json');
  const mode = process.argv[2] ?? '';
  const fail = (problems: string[]): never => {
    const more = problems.length > 30 ? `\n... and ${problems.length - 30} more` : '';
    process.stderr.write(`comparison-data: ${problems.length} problem(s)\n${problems.slice(0, 30).join('\n')}${more}\n`);
    process.exit(1);
  };
  const committed = (): Comparison => JSON.parse(readFileSync(copy, 'utf8')) as Comparison;
  if (mode === '--built') {
    const problems = builtProblems(siteDir, committed());
    if (problems.length > 0) fail(problems);
    process.stdout.write(`comparison-data: every built guide shows the copy's prices, rows, sources and dates in ${LOCALES.length} languages\n`);
  } else {
    const fresh = existsSync(hub);
    const words = Object.fromEntries(LOCALES.filter((locale) => locale !== 'en').flatMap((locale) => {
      const file = path.join(website, 'website', 'src', 'i18n', locale, 'content.json');
      return existsSync(file) ? [[locale, JSON.parse(readFileSync(file, 'utf8')) as WebsiteWords]] : [];
    }));
    const data = fresh ? printable(JSON.parse(readFileSync(hub, 'utf8')) as Source, words) : committed();
    const problems = comparisonProblems(data);
    const text = `${JSON.stringify(data, null, 2)}\n`;
    const stale = fresh && (!existsSync(copy) || readFileSync(copy, 'utf8') !== text);
    const undated = guideDays(siteDir, data).filter(({ file, day }) => stamped(readFileSync(file, 'utf8'), day) !== readFileSync(file, 'utf8'));
    if (mode === '--check') {
      if (stale) problems.push('src/data/competitors.json differs from the website\'s comparison data; run `yarn compare:data`');
      for (const { file, day } of undated) problems.push(`${path.relative(siteDir, file)}: its front matter does not carry ${day}`);
    }
    if (problems.length > 0) fail(problems);
    if (mode !== '--check') {
      if (stale) writeFileSync(copy, text);
      for (const { file, day } of undated) writeFileSync(file, stamped(readFileSync(file, 'utf8'), day));
    }
    const guides = data.competitors.filter((rival) => !rival.gone).length;
    process.stdout.write(`comparison-data: ${guides} guides and ${data.competitors.length - guides} unreadable listings, oldest check ${data.lastChecked} (${fresh ? 'from the website' : 'committed copy'})\n`);
  }
}
