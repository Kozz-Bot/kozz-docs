import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';

import styles from './index.module.css';

export default function Home(): JSX.Element {
  const title = translate({id: 'home.title', message: 'Documentação do Kozz'});
  const description = translate({
    id: 'home.description',
    message: 'Crie automações com o framework Kozz no Connect ou no seu próprio gateway.',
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
            <p><Translate id="home.selfHosting.description">Hospede a ZAPO e o kozz-gw. Você administra a conexão, as chaves e a sessão do WhatsApp.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/self-hosting/">
              <Translate id="home.selfHosting.link">Abrir a trilha de self-hosting</Translate>
            </Link>
          </section>
          <section className={styles.track} aria-labelledby="kozz-connect">
            <p className={styles.eyebrow}><Translate id="home.connect.label">Serviço gerenciado</Translate></p>
            <h2 id="kozz-connect">Kozz Connect</h2>
            <p><Translate id="home.connect.description">Vincule seu WhatsApp pelo painel. O Kozz hospeda a ZAPO e o gateway. Execute seus módulos Node.js onde preferir.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/connect/">
              <Translate id="home.connect.link">Abrir a trilha do Kozz Connect</Translate>
            </Link>
          </section>
          <section className={styles.track} aria-labelledby="framework">
            <h2 id="framework"><Translate id="home.framework.title">Referência do framework</Translate></h2>
            <p><Translate id="home.framework.description">Crie módulos com kozz-module-maker para o Kozz Connect ou para seu próprio gateway. Consulte comandos, respostas, recursos e eventos.</Translate></p>
            <Link className="button button--outline button--primary" to="/docs/intro">
              <Translate id="home.framework.link">Consultar o framework</Translate>
            </Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
