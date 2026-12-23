# Documentação do Kozz

Site estático em Docusaurus 2. Use Node.js 24 e `npm ci`.

O português do Brasil é o idioma padrão; o inglês fica em `/en/`.
Ao criar ou mover uma página em `docs/`, mantenha a versão correspondente
no mesmo caminho relativo em `i18n/en/docusaurus-plugin-content-docs/current/`,
com o mesmo `slug` quando houver. Use links relativos aos arquivos `.mdx`
entre guias para que o Docusaurus preserve o idioma do leitor.

| Destino | Comando | Caminho público |
| --- | --- | --- |
| Preview da Vercel ou domínio próprio | `KOZZ_DOCS_ROOT=1 npm run build` | `/` |
| Publicação legada | `npm run build` | `/kozz-docs/` |

Os dois comandos escrevem em `build/`. Rode-os em checkouts separados para
comparar as duas saídas ou use `-- --out-dir CAMINHO` para separá-las. Para
conferir localmente, `npx docusaurus serve --host 127.0.0.1` usa `build/` e a
configuração do ambiente: passe `KOZZ_DOCS_ROOT=1` também ao servir o build da
raiz. O servidor legado continua usando `npm start`.

Na Vercel, importe este repositório com Node.js 24 e diretório de saída
`build`. O `vercel.json` já seleciona o build da raiz. Adicione
`docs.kozz-bot.com.br` ao projeto e use os registros DNS indicados na tela do
domínio da Vercel. Não altere o deploy de `gramont.digital/kozz-docs/` para
usar o build da raiz. A variável `DOCUSAURUS_URL` permite trocar a origem
canônica, se necessário, sem mudar o caminho público escolhido.

Antes de publicar os links no Kozz Web, confirme por HTTPS a home, as trilhas
`/docs/self-hosting/` e `/docs/connect/`, os guias `/docs/setup/` e
`/docs/automate/` e suas páginas correspondentes em `/en/`. Confira o seletor
de idiomas e o carregamento dos assets também no destino legado.