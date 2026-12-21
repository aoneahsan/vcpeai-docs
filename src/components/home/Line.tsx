import React from 'react';
import Link from '@docusaurus/Link';

const PART = /(\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

/** A line of docs-home copy with its links and keys drawn. */
export function Line({ text }: { text: string }): React.JSX.Element {
  return <>{text.split(PART).map((part, index) => {
    const link = LINK.exec(part);
    if (link) return link[2].startsWith('/') ? <Link key={index} to={link[2]}>{link[1]}</Link> : <Link key={index} href={link[2]}>{link[1]}</Link>;
    return part.startsWith('`') ? <kbd key={index} dir="ltr">{part.slice(1, -1)}</kbd> : part;
  })}</>;
}

/** The same line as plain words, for structured data. */
export const plain = (text: string): string => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');
