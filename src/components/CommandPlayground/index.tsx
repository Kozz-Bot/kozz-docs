import React, {useState} from 'react';
import {translate} from '@docusaurus/Translate';
import {parse} from './gatewayParser';
import styles from './styles.module.css';

function formatValue(value: string | number | boolean | null): string {
  if (Object.is(value, -0)) return '-0';
  return typeof value === 'number' ? String(value) : JSON.stringify(value);
}

export default function CommandPlayground(): JSX.Element {
  const examples = [
    {
      label: translate({id: 'commandPlayground.full.label', message: 'Comando completo'}),
      command: translate({id: 'commandPlayground.full.command', message: '!agenda criar Café da equipe --sala Sala Azul --vagas 007 --avisar'}),
      explanation: translate({id: 'commandPlayground.full.explanation', message: '“agenda” é o módulo, “criar” é o método e “Café da equipe” é o texto livre. Nas opções, “Sala Azul” fica como texto, 007 vira o número 7 e --avisar sem valor vira true.'}),
    },
    {
      label: translate({id: 'commandPlayground.default.label', message: 'Só o módulo'}),
      command: '!agenda',
      explanation: translate({id: 'commandPlayground.default.explanation', message: 'Sem outro nome depois de “agenda”, o método é default. Não há texto livre nem opções; por isso query fica vazia.'}),
    },
    {
      label: translate({id: 'commandPlayground.text.label', message: 'Texto no método padrão'}),
      command: translate({id: 'commandPlayground.text.command', message: '/agenda default Café da equipe'}),
      explanation: translate({id: 'commandPlayground.text.explanation', message: '/ funciona como !. Escrever default permite passar texto ao método padrão sem que “Café” vire o nome do método. Nesse caso, query contém só “Café da equipe”.'}),
    },
    {
      label: translate({id: 'commandPlayground.flag.label', message: 'Opção booleana'}),
      command: translate({id: 'commandPlayground.flag.command', message: '!agenda --avisar false'}),
      explanation: translate({id: 'commandPlayground.flag.explanation', message: 'false é um valor booleano, não texto. Apague só o false e veja --avisar passar a valer true. Não é preciso escrever default antes de uma opção.'}),
    },
    {
      label: translate({id: 'commandPlayground.number.label', message: 'Número depois do módulo'}),
      command: '!agenda 20',
      explanation: translate({id: 'commandPlayground.number.explanation', message: 'Aqui 20 é o nome do método (o texto “20”), não um argumento numérico. Compare com !agenda default 20 e !agenda --vagas 20.'}),
    },
  ];
  const [command, setCommand] = useState(examples[0].command);
  const example = examples.find((item) => item.command === command);
  const result = command.trim() ? parse(command) : null;
  const parsed = result?.isError === false ? result.result : null;
  const namedArgs = Object.entries(parsed?.namedArgs ?? {});
  const hasNonFiniteNumber = namedArgs.some(([, value]) =>
    typeof value === 'number' && !Number.isFinite(value),
  );
  // Arcsecond reports the offset in UTF-8 bytes, not in JavaScript code units.
  const remaining = result?.isError === false
    ? new TextDecoder().decode(new TextEncoder().encode(command).subarray(result.index))
    : '';

  let status: string;
  if (!result) {
    status = translate({id: 'commandPlayground.empty', message: 'Digite um comando ou escolha um exemplo para começar.'});
  } else if (result.isError) {
    status = /^[!/]/.test(command)
      ? translate({id: 'commandPlayground.missingModule', message: 'Escreva o nome do módulo depois de ! ou /.'})
      : translate({id: 'commandPlayground.missingPrefix', message: 'Comece com ! ou /, sem espaços antes.'});
  } else if (remaining.trim()) {
    status = translate({id: 'commandPlayground.partial', message: 'O parser leu apenas parte do comando. Trecho não interpretado:'});
  } else {
    status = translate({id: 'commandPlayground.parsed', message: 'Comando interpretado.'});
  }

  return (
    <section className={styles.playground} aria-label={translate({id: 'commandPlayground.title', message: 'Simulador de comandos'})}>
      <fieldset className={styles.presets}>
        <legend>{translate({id: 'commandPlayground.examples', message: 'Experimente um exemplo'})}</legend>
        <div className={styles.buttons}>
          {examples.map((item) => (
            <button
              type="button"
              key={item.command}
              className={`button button--primary button--sm${example === item ? '' : ' button--outline'}`}
              aria-pressed={example === item}
              onClick={() => setCommand(item.command)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className={styles.explanation} aria-live="polite">
          {example?.explanation ?? translate({id: 'commandPlayground.custom', message: 'Edite à vontade: o resultado muda enquanto você digita.'})}
        </p>
      </fieldset>
      <label className={styles.label} htmlFor="command-playground-input">
        {translate({id: 'commandPlayground.input', message: 'Comando'})}
      </label>
      <input
        type="text"
        className={styles.editor}
        id="command-playground-input"
        aria-describedby="command-playground-hint"
        autoCapitalize="off"
        autoComplete="off"
        spellCheck={false}
        maxLength={512}
        value={command}
        onChange={(event) => setCommand(event.currentTarget.value)}
      />
      <small id="command-playground-hint">
        {translate({id: 'commandPlayground.hint', message: 'O texto fica nesta página: nada é enviado ou executado.'})}
      </small>
      <div role="region" aria-label={translate({id: 'commandPlayground.result', message: 'Resultado do parsing'})} className={styles.result}>
        <p className={styles.status} role="status">
          {status}{remaining.trim() ? <> <code>{remaining}</code></> : null}
        </p>
        {parsed && (
          <div className={styles.columns}>
            <div className={styles.json}>
              <p className={styles.label}>JSON</p>
              <pre><code>{JSON.stringify(parsed, null, 2)}</code></pre>
              {hasNonFiniteNumber && (
                <small>{translate({id: 'commandPlayground.nonFinite', message: 'JSON não aceita valores infinitos, que aparecem como null. Veja o valor interpretado na tabela.'})}</small>
              )}
            </div>
            <table className={styles.details}>
              <caption>{translate({id: 'commandPlayground.details', message: 'Partes do comando'})}</caption>
              <thead>
                <tr>
                  <th scope="col">{translate({id: 'commandPlayground.field', message: 'Campo'})}</th>
                  <th scope="col">{translate({id: 'commandPlayground.value', message: 'Valor'})}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{translate({id: 'commandPlayground.module', message: 'Módulo'})}</th>
                  <td><code>{formatValue(parsed.module)}</code></td>
                </tr>
                <tr>
                  <th scope="row">{translate({id: 'commandPlayground.method', message: 'Método'})}</th>
                  <td><code>{formatValue(parsed.method)}</code></td>
                </tr>
                <tr>
                  <th scope="row">{translate({id: 'commandPlayground.immediateArg', message: 'Texto livre'})}</th>
                  <td><code>{formatValue(parsed.immediateArg)}</code></td>
                </tr>
                <tr>
                  <th scope="row">{translate({id: 'commandPlayground.namedArgs', message: 'Opções'})}</th>
                  <td>{namedArgs.length ? (
                    <ul>
                      {namedArgs.map(([name, value]) => (
                        <li key={name}><code>{name}</code>: <code>{formatValue(value)}</code></li>
                      ))}
                    </ul>
                  ) : <code>null</code>}</td>
                </tr>
                <tr>
                  <th scope="row"><code>query</code></th>
                  <td><code>{formatValue(parsed.query)}</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}