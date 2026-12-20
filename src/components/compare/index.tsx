import React from 'react';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type { Comparison, Limit, Locale, Price, Rival, Status } from '@site/src/data/comparison-data';
import data from '@site/src/data/competitors.json';

/*
 * The parts of a "Moving from ..." guide that state a fact about another extension: the day it was checked, its
 * prices and the rows its own pages answer. Every one is read from `src/data/competitors.json`, which
 * `yarn compare:data` copies from the website's comparison data, so the ten languages cannot drift apart.
 * The guides' own words (what to move, and how) stay in their Markdown.
 */

const COMPARISON = data as Comparison;
const BROWSER_ROWS = new Set(['chrome', 'firefox', 'edge']);

interface SlugProps {
  /** The extension's slug in the data file, which is also its guide's file name. Left out, the whole list is meant. */
  readonly slug?: string;
}

function rivalOf(slug: string): Rival {
  const rival = COMPARISON.competitors.find((entry) => entry.slug === slug);
  if (!rival) throw new Error(`No extension "${slug}" in src/data/competitors.json`);
  return rival;
}

function useLocale(): Locale {
  return useDocusaurusContext().i18n.currentLocale as Locale;
}

/** A check day in the page's language, as text and as a machine-readable date. */
function Day({ day }: { readonly day: string }): React.JSX.Element {
  const locale = useLocale();
  return <time dateTime={day}>{COMPARISON.days[day]?.[locale] ?? day}</time>;
}

/** A link to another company's page: a new tab, and no ranking credit. */
function TheirLink({ href, label, children }: {
  readonly href: string;
  readonly label: string;
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return <a href={href} target="_blank" rel="noopener noreferrer nofollow" aria-label={label}>{children}</a>;
}

/** The day an extension's pages were last read; without a slug, the oldest check on the list. */
export function CheckedDay({ slug }: SlugProps): React.JSX.Element {
  return <Day day={slug ? rivalOf(slug).lastChecked : COMPARISON.lastChecked} />;
}

/** "Last checked 20 December 2026." in bold, opening the paragraph that says what the extension is. */
export function CheckedOn({ slug }: SlugProps): React.JSX.Element {
  const [before, after = ''] = translate({
    id: 'compare.checked',
    message: 'Last checked {date}.',
    description: 'Bold opening of a compare guide; {date} is replaced by the check date',
  }).split('{date}');
  return <strong>{before}<CheckedDay slug={slug} />{after}</strong>;
}

function statusWord(status: Status, key: string): string {
  if (status === 'not-stated') return translate({ id: 'compare.notStated', message: 'Not stated on the pages we checked' });
  // Japanese and Chinese say "supported" for a browser and "has it" for a feature.
  const group = BROWSER_ROWS.has(key) ? 'browser' : 'status';
  const english = { yes: 'Yes', no: 'No', partial: 'Partly' }[status];
  return translate({ id: `compare.${group}.${status}`, message: english });
}

function limitWords(limit: Limit): string {
  switch (limit) {
    case 'account':
      return translate({ id: 'compare.limit.account', message: 'needs a connected account' });
    case 'history':
      return translate({ id: 'compare.limit.history', message: "you switch it on, it's off by default" });
    case 'website':
      return translate({ id: 'compare.limit.website', message: 'on the website, opened from the extension' });
    case 'facebook':
      return translate({ id: 'compare.limit.facebook', message: 'we only find the video there' });
  }
}

/** Our own answer on a row, with the limit it carries: "Yes (needs a connected account)". */
function ourAnswer(key: string): string {
  const ours = COMPARISON.ours[key];
  const status = statusWord(ours?.status ?? 'not-stated', key);
  if (!ours?.limit) return status;
  return translate(
    { id: 'compare.withLimit', message: '{status} ({limit})', description: 'Our answer on a row and the limit it carries' },
    { status, limit: limitWords(ours.limit) },
  );
}

/** The figure exactly as their page gives it, with how often it is paid. */
function priceText(price: Price): string {
  if (price.amount === null) return translate({ id: 'compare.notStated', message: 'Not stated on the pages we checked' });
  const amount = price.currency === 'USD' ? `$${price.amount}` : `${price.currency ?? ''} ${price.amount}`.trim();
  switch (price.period) {
    case 'forever':
      return translate({ id: 'compare.period.forever', message: '{amount} forever' }, { amount });
    case 'month':
      return translate({ id: 'compare.period.month', message: '{amount} / month' }, { amount });
    case 'year':
      return translate({ id: 'compare.period.year', message: '{amount} / year' }, { amount });
    case 'one-time':
      return translate({ id: 'compare.period.oneTime', message: '{amount} one time' }, { amount });
    default:
      return amount;
  }
}

/** "Store listing" is our name for a listing with no plan of its own; a real plan keeps the name its maker gave it. */
function planName(price: Price): string {
  return price.plan === 'Store listing' ? translate({ id: 'compare.storeListing', message: 'Store listing' }) : price.plan;
}

/** The extension's prices: each plan, its figure, its terms and the page it was read on. */
export function RivalPrices({ slug }: Required<SlugProps>): React.JSX.Element {
  const rival = rivalOf(slug);
  const locale = useLocale();
  const source = translate({ id: 'compare.source', message: 'Source' });
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">{translate({ id: 'compare.head.plan', message: 'Plan' })}</th>
          <th scope="col">{translate({ id: 'compare.head.price', message: 'Price' })}</th>
          <th scope="col">{translate({ id: 'compare.head.notes', message: 'Notes' })}</th>
        </tr>
      </thead>
      <tbody>
        {rival.prices.map((price) => {
          const note = price.note?.[locale] ?? price.note?.en;
          return (
            <tr key={price.plan}>
              <td>{planName(price)}</td>
              <td>{priceText(price)}</td>
              <td>
                {note ? `${note} ` : null}
                <TheirLink href={price.source} label={`${source}: ${rival.name}, ${planName(price)}`}>{source}</TheirLink>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function rowLabel(key: string, english: string): string {
  return BROWSER_ROWS.has(key) ? english : translate({ id: `compare.row.${key}`, message: english });
}

/**
 * The rows the extension's own pages answer, beside ours. A row its pages are silent on is left out, because a page
 * that does not mention something has not said no; the guide's own paragraph above the table names those rows.
 */
export function RivalRows({ slug }: Required<SlugProps>): React.JSX.Element {
  const rival = rivalOf(slug);
  const source = translate({ id: 'compare.source', message: 'Source' });
  const stated = COMPARISON.features.filter(({ key }) => rival.features[key]?.status !== 'not-stated');
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">{translate({ id: 'compare.head.what', message: 'What' })}</th>
          <th scope="col">Video Controls Plus</th>
          <th scope="col">{rival.name}</th>
        </tr>
      </thead>
      <tbody>
        {stated.map(({ key, label }) => {
          const theirs = rival.features[key]!;
          const row = rowLabel(key, label);
          return (
            <tr key={key}>
              <td>{row}</td>
              <td>{ourAnswer(key)}</td>
              <td>
                {statusWord(theirs.status, key)}
                {theirs.source ? <>{' '}<TheirLink href={theirs.source} label={`${source}: ${rival.name}, ${row}`}>{source}</TheirLink></> : null}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
