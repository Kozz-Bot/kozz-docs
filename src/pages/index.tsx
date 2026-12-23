import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';

import styles from './index.module.css';

export default function Home(): JSX.Element {
  const title = translate({id: 'home.title', message: 'Documentação do Kozz'});
  const description = translate({
    id: 'home.description',
    message: 'Guias para hospedar o framework ou usar o serviço gerenciado Kozz Connect.',
  });

  return (
    <Layout title={title} description={description}>
      <main className={`container ${styles.home}`}>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <div className={styles.tracks}>
          <section className={styles.track} aria-labelledby="self-hosting">
            <p className={styles.eyebrow}><Translate id="home.selfHosting.label">No seu servidor</Translate></p>
            <h2 id="self-hosting">Self-hosting</h2>
            <p><Translate id="home.selfHosting.description">Instale o framework, pareie o WhatsApp com a ZAPO e crie seus próprios comandos. Você mantém o servidor e a sessão.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/self-hosting/">
              <Translate id="home.selfHosting.link">Abrir a trilha de self-hosting</Translate>
            </Link>
          </section>
          <section className={styles.track} aria-labelledby="kozz-connect">
            <p className={styles.eyebrow}><Translate id="home.connect.label">Serviço gerenciado</Translate></p>
            <h2 id="kozz-connect">Kozz Connect</h2>
            <p><Translate id="home.connect.description">Vincule seu WhatsApp pelo painel. Integre seu sistema com módulos Node.js ou com a API do Automate.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/connect/">
              <Translate id="home.connect.link">Abrir a trilha do Kozz Connect</Translate>
            </Link>
          </section>
          <section className={styles.track} aria-labelledby="framework">
            <h2 id="framework"><Translate id="home.framework.title">Referência do framework</Translate></h2>
            <p><Translate id="home.framework.description">Crie módulos com kozz-module-maker para o Kozz Connect ou para seu próprio gateway. Consulte comandos, métodos e permissões de cada ambiente.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/intro">
              <Translate id="home.framework.link">Consultar o framework</Translate>
            </Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
