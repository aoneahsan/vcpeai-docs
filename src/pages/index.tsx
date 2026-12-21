import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { PRIMARY_PLATFORM, SECONDARY_PLATFORMS } from '../data/platforms';
import { GUIDES, homeText, INTRO, QUESTIONS, SECTIONS, STEPS } from '../data/home';
import { updated } from '../data/home-updated.json';
import styles from './index.module.css';

// The page's own summary for search results: what these docs cover, in this product's numbers (vcpeai-docs#1 box 2).
const DESCRIPTION = translate({
  id: 'home.description',
  message: 'Docs for Video Controls Plus: speed from 0.1x to 16x, the A-B loop, 400% audio boost, the YouTube, Netflix and LinkedIn extras, shortcuts and your data.',
});

const PART = /(\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

/** A line of copy with its links and keys drawn. */
function Line({ text }: { text: string }): React.JSX.Element {
  return <>{text.split(PART).map((part, index) => {
    const link = LINK.exec(part);
    if (link) return link[2].startsWith('/') ? <Link key={index} to={link[2]}>{link[1]}</Link> : <Link key={index} href={link[2]}>{link[1]}</Link>;
    return part.startsWith('`') ? <kbd key={index} dir="ltr">{part.slice(1, -1)}</kbd> : part;
  })}</>;
}

/** The same line as plain words, for structured data. */
const plain = (text: string): string => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');

/** The docs front page: what is covered, four first steps, guides by job, every section, and questions before installing. */
export default function Home(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const date = new Intl.DateTimeFormat(i18n.localeConfigs[i18n.currentLocale]?.htmlLang ?? i18n.currentLocale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updated));
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: QUESTIONS.map((id) => ({
    '@type': 'Question', name: homeText(`q${id}`), acceptedAnswer: { '@type': 'Answer', text: plain(homeText(`a${id}`)) } })) };
  return <Layout title={translate({ id: 'home.pageTitle', message: 'A manual for every control and key', description: 'The docs home page title, before the site name' })} description={DESCRIPTION}>
    <Head><script type="application/ld+json">{JSON.stringify(faq)}</script></Head>
    <main className={styles.page}>
    <section className={styles.hero}><div className={styles.wrap}>
      <div><h1>{homeText('docsTitle')}</h1><p className={styles.lede}>{homeText('docsLede')}</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/docs/intro"><Translate id="home.readDocs">Read the docs</Translate> ↗</Link>
          <Link className={styles.secondary} href={PRIMARY_PLATFORM.href}><Translate id="home.addToChrome">Add to Chrome</Translate> ↗</Link>
        </div>
        <p className={styles.also}><span><Translate id="home.alsoOn">Also on</Translate></span>{SECONDARY_PLATFORMS.map((platform) => <Link key={platform.id} href={platform.href}>{platform.shortName} ↗</Link>)}<Link to="/apps"><Translate id="home.allApps">All apps</Translate> →</Link></p>
      </div>
      <div className={styles.timeline} aria-hidden="true"><span>0:00</span><span className={styles.track}><i /></span><span>10:00</span></div>
    </div></section>

    <section className={styles.sections} aria-labelledby="docs-intro-title"><div className={`${styles.wrap} ${styles.split}`}>
      <div><h2 id="docs-intro-title">{homeText('introTitle')}</h2>
        <p className={styles.updated}><time dateTime={updated}>{homeText('updated', { date })}</time></p></div>
      <div className={styles.prose}>{INTRO.map((key) => <p key={key}><Line text={homeText(key)} /></p>)}</div>
    </div></section>

    <section className={styles.startBand} aria-labelledby="docs-start-title"><div className={`${styles.wrap} ${styles.split}`}>
      <h2 id="docs-start-title">{homeText('startTitle')}</h2>
      <ol className={styles.steps}>{STEPS.map(({ key, to }) => <li key={key}>
        <h3><Link to={to}>{homeText(`${key}Title`)}</Link></h3><p><Line text={homeText(`${key}Text`)} /></p></li>)}</ol>
    </div></section>

    <section className={styles.sections} aria-labelledby="docs-guides-title"><div className={styles.wrap}>
      <h2 id="docs-guides-title">{homeText('guidesTitle')}</h2>
      <ul className={styles.guides}>{GUIDES.map(({ key, to }) => <li key={key}>
        <Link to={to}>{homeText(`${key}Title`)}</Link><span>{homeText(`${key}Text`)}</span></li>)}</ul>
    </div></section>

    <section className={styles.sections} aria-labelledby="docs-sections-title"><div className={styles.wrap}>
      <h2 id="docs-sections-title"><Translate id="home.pickNext">Pick the next page.</Translate></h2>
      <div className={styles.grid}>{SECTIONS.map(({ key, to }) =>
        <Link key={key} className={styles.card} to={to}>
          <strong>{homeText(`${key}.title`)}</strong>
          <span>{homeText(`${key}.text`)}</span>
          <small><Translate id="home.openArticle">Open article</Translate> ↗</small>
        </Link>)}</div>
    </div></section>

    <section className={styles.questionBand} aria-labelledby="docs-questions-title"><div className={`${styles.wrap} ${styles.split}`}>
      <h2 id="docs-questions-title">{homeText('questionsTitle')}</h2>
      <div className={styles.questions}>{QUESTIONS.map((id) => <div key={id}>
        <h3>{homeText(`q${id}`)}</h3><p><Line text={homeText(`a${id}`)} /></p></div>)}</div>
    </div></section>

    <div className={styles.sitemapBand}><div className={styles.wrap}>
      <p className={styles.credit}><Translate id="home.creditFull" values={{ zaions: <Link href="https://zaions.com">Zaions</Link>, developer: <Link href="https://aoneahsan.com">Ahsan Mahmood</Link>, blog: <Link href="https://vcpeai.aoneahsan.com/blog"><Translate id="home.blogName">Video Controls Plus blog</Translate></Link> }}>{'Written by the Video Controls Plus team at {zaions}, the products company of developer {developer}. Step-by-step guides for each platform live on the {blog}.'}</Translate></p>
      <Link to="/sitemap"><Translate id="home.searchSitemap">Search the docs sitemap</Translate> ↗</Link></div></div>
  </main></Layout>;
}
