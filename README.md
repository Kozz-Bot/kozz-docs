# Documentação do Kozz

Site estático em Docusaurus 2. Use Node.js 24 e `npm ci`.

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

Antes de publicar os links no Kozz Web, confirme por HTTPS o acesso direto
a `/docs/setup/` e `/docs/automate/`, a navegação pela home e o carregamento
dos assets. No legado, confirme que `/kozz-docs/docs/setup/` continua aberto.