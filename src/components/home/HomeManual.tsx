import React from 'react';
import Link from '@docusaurus/Link';
import { homeText, MANUAL, type ManualBlock } from '../../data/home';
import styles from '../../pages/index.module.css';
import { Line } from './Line';

const numbers = (count: number): number[] => Array.from({ length: count }, (_, index) => index + 1);

/** One manual block, drawn with the classes the docs home already uses. */
function Block({ block }: { block: ManualBlock }): React.JSX.Element {
  const titleId = `docs-${block.id}-title`;
  const title = <h2 id={titleId}>{homeText(`${block.id}Title`)}</h2>;
  if (block.kind === 'prose') return <section className={styles.sections} aria-labelledby={titleId}>
    <div className={`${styles.wrap} ${styles.split}`}>{title}
      <div className={styles.prose}>{block.keys.map((key) => <p key={key}><Line text={homeText(key)} /></p>)}</div></div></section>;
  if (block.kind === 'steps') return <section className={styles.startBand} aria-labelledby={titleId}>
    <div className={`${styles.wrap} ${styles.split}`}><div>{title}<p className={styles.updated}>{homeText(block.lede)}</p></div>
      <ol className={styles.steps}>{numbers(block.count).map((n) => <li key={n}>
        <h3 id={`docs-${block.id}-${n}`}>{homeText(`${block.id}${n}Title`)}</h3><p><Line text={homeText(`${block.id}${n}Text`)} /></p></li>)}</ol>
    </div></section>;
  if (block.kind === 'items') return <section className={styles.sections} aria-labelledby={titleId}>
    <div className={`${styles.wrap} ${styles.split}`}><div>{title}{block.lede && <div className={styles.prose}><p><Line text={homeText(block.lede)} /></p></div>}</div>
      <div className={styles.questions}>{numbers(block.count).map((n) => <div key={n}>
        <h3 id={`docs-${block.id}-${n}`}>{homeText(`${block.prefix}${n}Title`)}</h3><p><Line text={homeText(`${block.prefix}${n}Text`)} /></p></div>)}</div>
    </div></section>;
  return <section className={styles.sections} aria-labelledby={titleId}><div className={styles.wrap}>{title}
    <div className={styles.prose}><p><Line text={homeText(block.lede)} /></p></div>
    <ul className={styles.guides}>{block.links.map((to, index) => <li key={to + index}>
      <Link to={to}>{homeText(`${block.prefix}${index + 1}Title`)}</Link><span><Line text={homeText(`${block.prefix}${index + 1}Text`)} /></span></li>)}</ul>
  </div></section>;
}

/** The manual half of the docs home: setup, a first session, the pieces, where settings live, the account line, AI, data, updates, fixes and words. */
export function HomeManual(): React.JSX.Element {
  return <>{MANUAL.map((block) => <Block key={block.id} block={block} />)}</>;
}
