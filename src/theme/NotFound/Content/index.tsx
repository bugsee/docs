import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';
import styles from './styles.module.css';

const LINKS = [
  { label: 'CLI', to: '/cli/' },
  { label: 'Pricing', href: 'https://bugsee.com/pricing/' },
  { label: 'FAQ', href: 'https://bugsee.com/faq/' },
  { label: 'Blog', href: 'https://bugsee.com/blog/' },
];

export default function NotFoundContent(): React.JSX.Element {
  const webp = useBaseUrl('/img/not-found/anteater.webp');
  const png = useBaseUrl('/img/not-found/anteater.png');
  return (
    <>
      <Head>
        <title>Page not found | Bugsee</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={styles.section}>
        <div className={styles.grid}>
          <div className={styles.text}>
            <div className={styles.eyebrow}>Error 404</div>
            <h1 className={styles.title}>Hmm, we can&apos;t find that page</h1>
            <p className={styles.lead}>
              The link may be broken, or the page may have moved. Head back to the
              documentation home, or try one of these instead.
            </p>
            <div className={styles.actions}>
              <Link className={`button button--outline button--primary ${styles.homeButton}`} to="/">
                Return to docs home
              </Link>
            </div>
            <ul className={styles.links}>
              {LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.art}>
            <picture>
              <source srcSet={webp} type="image/webp" />
              <img
                src={png}
                alt="A red plush anteater shrugging, with question marks floating around its head"
                width={900}
                height={822}
                draggable={false}
              />
            </picture>
          </div>
        </div>
      </main>
    </>
  );
}
