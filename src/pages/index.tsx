import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/setup/">
            Hospedar o Kozz com ZAPO
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/automate/">
            Integrar com o Kozz Automate
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Guias"
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main className="container padding-vert--lg">
        <h2>Qual guia seguir?</h2>
        <p>Em <Link to="/docs/setup/">self-hosting</Link>, você instala o framework e conecta um WhatsApp ao seu próprio bot.</p>
        <p>O <Link to="/docs/automate/">Kozz Automate</Link> é uma integração opcional para quem já usa o Kozz Connect e quer conectar outro sistema.</p>
        <p>Se estiver criando comandos ou serviços, conheça a <Link to="/docs/intro">arquitetura do framework</Link>.</p>
      </main>
    </Layout>
  );
}
