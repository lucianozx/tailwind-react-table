# Tailwind React Table — guia para agentes e desenvolvedores

Este arquivo dá a quem for trabalhar neste repositório (pessoa ou agente de
IA) o contexto que não está no código: para que o pacote existe, as regras
que o dono decidiu, como ele é usado nos outros projetos e o que pode ser
feito a seguir. O `README.md` é a documentação para **quem usa** o pacote;
este arquivo é para **quem mexe** nele. Mantenha os dois em dia.

## Regras da conversa

- **Idioma:** tudo em português do Brasil: respostas, comentários de
  código, nomes de props novas, mensagens na tela e documentação. As props
  herdadas do TanStack e as já publicadas em inglês (`columns`, `data`,
  `onRowClick`…) ficam como estão; não renomeie API publicada.
- Antes de dizer que algo funciona, rode `npm run typecheck`,
  `npm run build` e `npm test`, nessa ordem. O teste roda sobre a `dist/`,
  então ele precisa do build antes.
- Commit e push só quando o dono pedir. Tag de versão só quando ele pedir
  para publicar uma versão.

## O que é

`DataTable`: componente React de tabela de dados feito **só com Tailwind
CSS 4**, sobre o [`@tanstack/react-table`](https://tanstack.com/table) v8,
que é headless: faz a lógica de ordenar, filtrar e paginar e não desenha
nada.

- **Repositório:** `git@github.com:lucianozx/tailwind-react-table.git`,
  **privado** por enquanto. Vai ficar público no futuro, então não coloque
  nada de cliente nem de projeto específico no código.
- **Origem:** é a tabela que o portal terrasislabs tinha em
  `src/components/ui/data-table.tsx` (versão de 07/10/2026), que tinha
  substituído o Material React Table. Ela virou pacote para todos os
  portais usarem a mesma tabela.
- **Referência de recursos:** [Material React Table](https://www.material-react-table.com/)
  (MRT). Os recursos de lá vêm para cá **aos poucos e escolhidos um a um
  pelo dono**. Não copie código, estilo nem dependências do MRT (ele usa
  MUI e Emotion, que este pacote existe para evitar). Implemente com o
  TanStack e com Tailwind. O roteiro está no fim deste arquivo.

## Decisões do dono (não reverter sem pedir)

| Decisão | Por quê / como |
|---|---|
| Sem MUI, sem Emotion, sem CSS-in-JS | O estilo é só classes Tailwind. |
| **Ícones em SVG embutido** (`src/icones.tsx`) | Sem `lucide-react` nem outra biblioteca de ícones. O traçado segue o do Lucide (licença ISC, citada no README). Ícone novo: copie o `<path>` do Lucide para um componente novo em `icones.tsx`, usando o `Icone` base. |
| **Cores por parâmetro** (`cores`), padrão em tons de `#123F36` | O pacote não depende do tema de nenhum projeto. Cada cor vira uma variável CSS `--trt-*` no elemento raiz (`src/cores.ts`) e as classes leem essas variáveis: `bg-(--trt-fundo)`, `text-(--trt-texto)/60`. Toda cor nova segue esse padrão: chave nova em `CoresTabela` e `CORES_PADRAO`, variável `--trt-*`, linha na tabela de cores do README. **Nunca** use cor fixa do Tailwind (`bg-gray-100`, `text-green-700`) nem token de um projeto (`bg-primary`, `bg-muted`). |
| Dependências do projeto (peer): só `react >= 18` e `@tanstack/react-table ^8.20` | Não acrescente dependência de runtime. Se um recurso parecer precisar de uma (virtualização, arrastar e soltar), pergunte antes. |
| Instalação **pelo GitHub, por tag** (`#v0.1.0`), sem npm por enquanto | Cada projeto fica numa versão fixa e só muda quando troca a tag. |
| **`dist/` vai para o git** | A instalação pelo GitHub não compila o pacote: usa a `dist/` que está no repositório. Toda mudança em `src/` precisa de `npm run build` e da `dist/` no mesmo commit. |
| Tudo no navegador (client-side) | A página entrega as linhas prontas; o componente filtra, ordena e pagina em memória. Modo servidor é recurso futuro (ver roteiro). |
| Licença `UNLICENSED`, `private: true` | Até o dono decidir abrir. |

## Estrutura

```
src/
  index.ts       exports públicos: DataTable, DataTableProps, CORES_PADRAO, CoresTabela
  DataTable.tsx  o componente (barra, tabela, paginação, MenuColunas, BotaoPagina)
  cores.ts       CoresTabela, CORES_PADRAO, variaveisDeCor() → variáveis --trt-*
  icones.tsx     ícones SVG (traçado do Lucide)
  layout.ts      LayoutTabela: validar o JSON salvo e montar o JSON a gravar
  useLayoutSalvo.ts  autosave com debounce
demo/            página de testes (npm run demo): 1.000 linhas, painel com todos os recursos
test/
  render.test.mjs  teste de fumaça (node:test + renderToStaticMarkup) sobre a dist/
  demo-html.mjs    gera um HTML estático para conferir o visual
tsup.config.ts   build ESM + CJS + .d.ts; banner "use client"; react e tanstack externos
```

Pontos do código que não são óbvios:
- **`"use client"`** vem do `banner` do tsup, não do código-fonte. O
  componente tem estado: no Next.js App Router ele precisa ser Client
  Component. Não tire o banner.
- **`declare module "@tanstack/react-table"`** acrescenta as opções por
  coluna em `meta`: `filterText`, `align`, `label`, `wrap` e `elastica`.
  Opção nova de coluna entra ali, documentada com JSDoc e no README.
- **Seleção, largura e ordem** ficam em estado interno (`rowSelection`,
  `columnSizing`, `columnOrder`) e precisam estar no `state` do
  `useReactTable`: sem isso o callback recebe a mudança, mas a tela não
  muda. A coluna das caixas e a coluna de sobra (redimensionar sem coluna
  elástica) são `<th>`/`<td>` desenhados à parte, não `ColumnDef`: assim
  não aparecem no menu de colunas nem entram na reordenação. Qualquer
  `colSpan` novo deve usar `colunasVisiveis`, que já as conta.
- **Formato padrão** (v0.4.0): botão antes do menu Colunas, só com
  `onLayoutChange`. Chama `onLayoutChange(null, "delete")` (assinatura em
  `OnLayoutChange`, tupla discriminada para o TypeScript estreitar o
  `layout` depois de checar a ação). Antes de chamar, aplica o estado do
  código (`estadoPadrao` = `calcularLayout(undefined)`), zera o pendente e
  marca esse estado como "já salvo", para não gravar o padrão de volta.
- **Layout salvo** (`src/layout.ts` + `src/useLayoutSalvo.ts`):
  `estadoDoLayout` trata o JSON como não confiável (vem do banco) e nunca
  lança erro; `layoutDoEstado` normaliza contra o padrão (ordem padrão vira
  `[]`, só entra visibilidade diferente da padrão, chaves ordenadas). A
  normalização é o que faz "mudou e desfez" não gravar: a comparação é por
  `JSON.stringify` com o último layout salvo. O id da coluna é calculado
  como o TanStack faz (`id` → `accessorKey` com "." virando "_" →
  `header` em texto); se o TanStack mudar isso, `colunasFolha` acompanha.
  O `layoutSalvo` é lido na montagem e, se chegar depois, aplicado uma
  única vez e só se o usuário não mexeu: não troque por "aplicar sempre
  que a prop mudar", porque o eco do servidor desfaria mudanças recentes.
- **Sem `overflow-hidden` na raiz** (v0.4.1): o menu Colunas e as dicas
  saem da caixa da tabela (com poucas linhas eram cortados na borda). Os
  cantos arredondados não dependem dele: barra e rodapé não têm fundo
  próprio, e sem a barra a área da tabela recorta o topo (`rounded-t-2xl`).
  Não volte o `overflow-hidden` na raiz; fundo novo encostando num canto
  precisa do próprio arredondamento.
- **Fixar pelo código x pelo usuário** (v0.5.0, decisão do dono): o
  `initialState.columnPinning` vale sempre; o `enableColumnPinning` só
  libera os botões ⇤ ⇥ no menu (e a fixação vinda do layout salvo). Por
  isso o desenho das fixas lê só o estado (`getIsPinned`), sem checar a
  prop. `meta.visibleInShowHideMenu: false` (nome do MRT) tira a coluna
  do menu; em `layout.ts` ela vira `foraDoMenu`: não é ocultável pelo JSON
  e a fixação dela vem sempre do código (início da esquerda, fim da
  direita). "Mostrar/Ocultar todas" só mexem nas colunas do menu.
- **Borda da coluna fixa** (v0.4.1, decisão do dono): só a linha de 1px
  (`inset` na cor da borda), **sem sombra**.
- **Colunas fixas** usam `position: sticky`. Decisão do dono (v0.4.0):
  coluna fixa **não tem alça de mover nem de largura** e fica sempre com o
  `size` do código (`larguraDoCodigo`), ignorando o `columnSizing` dela
  (que fica guardado: ao soltar, a largura do usuário volta). Por isso o
  deslocamento (`deslocamento`) é somado à mão com essas larguras, e não
  com `getStart`/`getAfter` do TanStack, que usam a largura redimensionada.
  Isso só bate com a tela se as larguras forem exatas: com fixas, a
  tabela entra em layout fixo (`larguraExata`) e coluna fixa não é
  elástica. A coluna de sobra fica **antes** das fixas à direita
  (`comPreenchimento`). Células fixas têm fundo opaco (`fundoFixo`, com
  `color-mix`) e `z-[2]`; a alça de largura tem `z-[1]` para não passar
  por cima das fixas ao rolar. A ordem na tela é esquerda → centro →
  direita (`ordemVisivel`), e reordenar só vale dentro da mesma região:
  dentro das fixas, a ordem é a da lista `columnPinning[lado]`, não o
  `columnOrder`.
- **Página de testes** (`demo/`): importa de `src/`, roda com o esbuild que
  vem com o tsup (`demo/servidor.mjs`, só em 127.0.0.1) e usa o Tailwind
  pela CDN, para não acrescentar dependência. Recurso novo entra também
  no painel dela.
- **Alça de reordenar é `<span role="button">`**, não `<button>`: o
  Firefox não inicia arrasto a partir de `<button>`.
- **Busca global sem acento e sem caixa** (`normalizar`). O
  `getColumnCanGlobalFilter: () => true` existe porque o TanStack, por
  padrão, deixa de fora colunas de booleano ou de data; para excluir uma
  coluna da busca, use `enableGlobalFilter: false` nela.
- Mudar a busca **volta para a página 1**, senão a tela mostraria "nenhum
  resultado" havendo resultados.
- **`max-w-0` + `truncate`** nas células: sem o `max-w-0`, um texto longo
  estica a coluna e empurra as outras para fora da tela. O `title` mostra o
  texto cortado.
- **Coluna `elastica`**: com ela, a tabela usa `table-fixed`, as demais
  colunas ficam exatamente com o `size` e a largura mínima é a soma dos
  `size`. Sem coluna elástica, os `size` são só proporções.
- **`enableLastColumnElastic`** (v0.5.1; nome em inglês a pedido do dono.
  `ultimaColunaElastica`, o nome do primeiro commit, segue como alias
  obsoleto): a última de
  `getCenterVisibleLeafColumns()` também é elástica (`ehElasticaPorPosicao`),
  recalculada a cada render, então segue reordenar, ocultar e fixar. Na
  `larguraDaColuna` ela conta com o `size` do código (como a fixa), para
  uma coluna alargada e levada ao fim não prender a tabela larga; o
  `columnSizing` dela fica guardado e volta quando ela sai do fim. Não
  vai para o layout salvo.
- O aviso do ESLint **"Compilation Skipped: Use of incompatible library"**
  no `useReactTable` é esperado (React Compiler e TanStack). Não tente
  "consertar" com `useMemo`/`useCallback`.
- Textos da tela estão em português e fixos no código ("Linhas por
  página", "1–25 de 137", "Buscar em todas as colunas..."). Se algum dia
  houver outro idioma, o caminho é uma prop de textos com padrão em pt-BR,
  como no `localization` do MRT.

## Tailwind: por que o projeto precisa do `@source`

O pacote **não traz CSS pronto**: ele traz classes Tailwind dentro do
JavaScript da `dist/`, e quem gera o CSS é o Tailwind 4 **do projeto que
usa**. O Tailwind 4 não olha dentro de `node_modules`, então cada projeto
precisa de uma linha no CSS principal, com o caminho relativo a esse
arquivo:

```css
@import "tailwindcss";
@source "../../node_modules/tailwind-react-table/dist";
```

Consequências:
- Classe nova no componente só aparece no projeto depois que ele
  **reinstala** o pacote **e reinicia** o servidor de dev. Um servidor que
  já estava rodando antes da instalação ou do `@source` mostra a tabela
  sem estilo: fundo transparente, bordas pretas e paginação sem
  espaçamento. Isso já aconteceu no terrasislabs em 09/11/2026, e a
  solução foi só reiniciar.
- Prefira classes **escritas por inteiro** no código. O Tailwind encontra
  as classes lendo o texto do arquivo, então uma classe montada por
  concatenação (`"bg-" + cor`) não é gerada.
- Os modificadores de opacidade sobre variáveis (`text-(--trt-texto)/60`)
  exigem Tailwind 4: o pacote não funciona com Tailwind 3.

**Decisão em aberto do dono:** ele perguntou se dá para o pacote trazer o
próprio CSS e dispensar o `@source`. Dá: gerar um `dist/tabela.css` no
build (Tailwind CLI lendo `src/`) e o projeto importar
`tailwind-react-table/tabela.css`. A troca: o CSS pronto pode duplicar
regras que o projeto já tem e muda a forma de instalar. Não implemente sem
ele escolher.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build                                  # gera dist/ (ESM, CJS e tipos)
npm test                                       # fumaça sobre a dist/
node test/demo-html.mjs <css-do-tailwind> saida.html   # página para ver o visual
npm run demo                                   # página de testes interativa (1.000 linhas)
```

Para conferir o visual num projeto de verdade sem criar tag, o
terrasislabs tem o `scripts/tabela-local.sh`:
- `ligar`: compila esta pasta e copia a `dist/` para o `node_modules` dele;
- `assistir`: faz o mesmo e recompila a cada alteração;
- `desligar`: volta para a versão da tag;
- `status`: mostra qual versão está em uso.

Ele copia a `dist/` em vez de usar `npm link`: o link traria o React desta
pasta junto, e dois Reacts quebram com "Invalid hook call". Ao portar para
outro projeto, mantenha a cópia.

### Testes

O teste atual é só de fumaça: renderiza no servidor com `renderToStaticMarkup`
e confere o HTML e as variáveis de cor. Recurso novo com comportamento
(clique, teclado, estado) merece teste de interação. Se for preciso
acrescentar dependência de desenvolvimento para isso (por exemplo,
Testing Library com jsdom ou happy-dom), pergunte antes.

## Publicar uma versão

1. Suba o `version` no `package.json`, seguindo semver. Enquanto estiver
   em 0.x: recurso novo sobe o **minor** (0.2.0) e correção sobe o
   **patch** (0.1.1). Mudança que quebra quem usa também sobe o minor,
   com aviso no README.
2. Atualize o README: a seção "O que já faz", a tabela de propriedades e
   o `meta`.
3. Rode `npm run typecheck && npm run build && npm test`.
4. Faça o commit com `src/` e `dist/` juntos.
5. Crie e envie a tag: `git tag vX.Y.Z && git push && git push --tags`.

**Compatibilidade:** os projetos usam a tabela em dezenas de telas.
Prop nova deve ser opcional e, sem ela, a tabela deve continuar idêntica.
Não mude padrões existentes (`initialPageSize = 25`, textos, cores) sem o
dono pedir.

## Quem usa e como

| Projeto | Situação |
|---|---|
| **terrasislabs** (`~/Documents/dev/terrasislabs`) | Usa o pacote pela tag `v0.1.0`. `src/components/ui/data-table.tsx` só repassa para o pacote, com `cores` ligadas ao tema do portal (`var(--primary)`, `var(--background)`, `var(--muted)`, `var(--border)`, `var(--foreground)`), e assim acompanha o claro/escuro. Vinte e oito telas importam esse arquivo. O `@source` fica em `src/app/globals.css`. |
| **questionar** | Ainda tem a cópia antiga da tabela (de 02/08). A troca para o pacote fica para quando o dono pedir. |

O dono perguntou se o terrasislabs precisa do arquivo de repasse ou se
poderia usar o componente direto. O repasse existe só para não repetir as
cores do tema nas 28 telas. Se um dia o pacote aceitar um padrão global de
cores (por exemplo, um `<ProvedorTabela cores={…}>` com React context), o
repasse pode sumir.

Uso real no terrasislabs, para medir o impacto de uma mudança:
- `onRowClick`: 24 telas;
- `filtros`: 20 telas;
- `rowClassName`: 12 telas;
- `rodapeTotais`: 6 telas;
- `initialSorting`: 5 telas;
- `initialPageSize` e `enableGlobalFilter`: 2 telas cada.

Antes de publicar uma versão, rode o `tabela-local.sh ligar` no
terrasislabs e confira as listas de Clientes, de Pedidos e da Bancada.

## Roteiro: recursos do Material React Table que podem vir para cá

O que já existe e equivale ao MRT: busca global, ordenação com
multi-ordenação, paginação, mostrar e ocultar colunas, linha clicável,
barra com filtros e botões extras, e linha de totais. Na v0.3.0 entrou o
item 12 (`enableColumnPinning` + `initialState.columnPinning`, nomes do
MRT a pedido do dono). Na v0.2.0 entraram
os itens 4 (seleção de linhas: `enableRowSelection` + `onSelecaoChange`),
11 (`enableColumnResizing`) e 17 (`enableColumnOrdering`, com
drag-and-drop nativo e setas do teclado). Os nomes dessas props seguem o
MRT a pedido do dono.

Os recursos abaixo estão agrupados pelo esforço com o TanStack v8. Todos
são **opcionais e desligados por padrão**. A escolha e a ordem são do
dono: proponha, não implemente por conta própria.

**Baixo esforço (o TanStack já faz a lógica; falta só a interface):**
1. **Densidade** (compacta, normal ou espaçosa): prop `densidade` e,
   opcionalmente, um botão na barra. No MRT é o `enableDensityToggle`.
2. **Cabeçalho fixo ao rolar** (`stickyHeader`), com `max-height` no
   contêiner da tabela.
3. **Estado de carregando**: prop `carregando` com linhas-esqueleto ou
   barra de progresso no topo (`state.isLoading` / `showProgressBars`).
4. ~~**Seleção de linhas**~~ (feito na v0.2.0) com caixas de marcação, "selecionar todas da
   página" e callback `onSelecaoChange`. Útil para ações em lote, como
   faturar vários pedidos. Usa o `getSelectedRowModel` do TanStack.
5. **Ações por linha**: coluna final com um menu "⋯" (`renderRowActions`).
6. **Número da linha** (`enableRowNumbers`).
7. **Tela cheia** (`enableFullScreenToggle`).
8. **Estado controlado**: aceitar `sorting`, `globalFilter`, `pagination`
   e `columnVisibility` de fora, com callbacks. Isso permite guardar a
   busca e a página na URL ou lembrar as colunas ocultas por usuário (no
   `localStorage` do projeto, não do pacote).

**Médio esforço:**
9. **Filtro por coluna**: linha de filtros sob o cabeçalho, com filtro de
   texto, `select` com os valores da coluna (`getFacetedUniqueValues`),
   intervalo numérico e intervalo de datas (`filterVariant` no MRT). É o
   mais pedido em listas grandes.
10. **Menu de ações da coluna** (o "⋮" do cabeçalho): ordenar, limpar
    ordenação, ocultar e fixar a coluna.
11. ~~**Redimensionar colunas**~~ (feito na v0.2.0) arrastando a borda do cabeçalho
    (`enableColumnResizing`; o TanStack tem o `columnSizing`).
12. ~~**Fixar colunas**~~ (feito na v0.3.0) à esquerda ou à direita (`enableColumnPinning`), com
    `position: sticky`.
13. **Linhas expansíveis / painel de detalhe** (`renderDetailPanel`):
    clicar na seta abre um conteúdo livre abaixo da linha.
14. **Modo servidor**: `manualPagination`, `manualSorting` e
    `manualFiltering`, com `rowCount` e callbacks, para listas grandes
    demais para carregar inteiras.
15. **Exportar CSV** das linhas filtradas, como função utilitária, sem
    dependência.

**Alto esforço (avaliar se vale):**
16. **Agrupamento e agregação** (`enableGrouping`): agrupar por uma coluna
    e somar, contar ou tirar a média por grupo.
17. ~~**Reordenar colunas arrastando**~~ (feito na v0.2.0) (`enableColumnOrdering`). Sem
    biblioteca de arrastar, o caminho é a API nativa de drag-and-drop do
    HTML, com cuidado na acessibilidade.
18. **Edição na própria célula ou na linha** (`enableEditing`).
19. **Virtualização** para milhares de linhas. Exige o
    `@tanstack/react-virtual`, que é dependência nova: só com aprovação.

Ao implementar qualquer item:
- Siga a regra das cores: as variáveis `--trt-*`, e cor nova entra em
  `CoresTabela`.
- Use ícones SVG em `icones.tsx`.
- Escreva os textos em pt-BR.
- Garanta a acessibilidade: `aria-sort`, `aria-label` nos botões só de
  ícone, uso pelo teclado e foco visível com `focus-visible:ring-(--trt-primaria)`.
- Mantenha o padrão do recurso como "desligado" e documente a prop no
  README e no JSDoc.
- Escreva um teste.
- Suba o minor da versão.
