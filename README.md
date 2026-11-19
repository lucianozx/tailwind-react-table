# Tailwind React Table

Tabela de dados para React feita só com **Tailwind CSS**, sobre o
[`@tanstack/react-table`](https://tanstack.com/table) (que cuida da lógica:
ordenar, filtrar, paginar — sem nenhum visual). Sem MUI, sem Emotion e sem
biblioteca de ícones (os ícones são SVG embutidos).

Inspirada no [Material React Table](https://www.material-react-table.com/);
os recursos de lá serão trazidos aos poucos, escolhidos um a um.

## O que já faz (v0.5.1)

- **Busca global** no topo, em todas as colunas visíveis, sem diferenciar
  maiúsculas nem acentos ("sao" acha "São").
- **Ordenação** por coluna (clique: crescente → decrescente → sem ordem;
  **Shift+clique** soma colunas, com o número da ordem ao lado da seta).
- **Paginação** no rodapé: "Linhas por página", "1–25 de 137",
  primeira/anterior/próxima/última.
- **Menu de colunas** para mostrar e ocultar.
- **Linha clicável** (mouse, Enter ou Espaço), **filtros extras** ao lado da
  busca, **botões extras** na barra e **linha de totais** no rodapé.
- **Cores por parâmetro** (padrão: tons de `#123F36`).
- Opcionais, desligados por padrão (v0.2.0):
  - **Seleção de linhas** (`enableRowSelection`): caixa em cada linha e,
    no cabeçalho, uma caixa que marca ou desmarca **todas as linhas
    visíveis** (as da página atual, já filtradas pela busca). Fica
    "parcial" quando só algumas estão marcadas. O rodapé mostra "N
    selecionadas" e "Limpar seleção".
  - **Redimensionar colunas** (`enableColumnResizing`): arrastar a borda
    direita do cabeçalho, ou setas ←/→ com a alça em foco; duplo clique
    volta ao `size`.
  - **Reordenar colunas** (`enableColumnOrdering`): arrastar a alça ⋮⋮ do
    cabeçalho, ou setas ←/→ com a alça em foco; "Restaurar ordem das
    colunas" no menu Colunas.
  - **Fixar colunas** (`enableColumnPinning`, v0.3.0): colunas presas à
    esquerda ou à direita, que não rolam na horizontal. O usuário fixa e
    solta pelo menu Colunas (botões ⇤ e ⇥); o padrão vem de
    `initialState.columnPinning`. Desde a v0.5.0, o `initialState` fixa
    colunas mesmo sem `enableColumnPinning`: aí só o código fixa, e o menu
    não mostra os botões.
  - **Última coluna elástica** (`enableLastColumnElastic`, v0.5.1): a
    última
    coluna visível e não fixa fica com a sobra de largura, e acompanha a
    posição quando o usuário reordena, oculta ou fixa colunas.
  - **Layout salvo** (`layoutSalvo` + `onLayoutChange`): a tabela entrega
    num JSON a ordenação, a ordem, as larguras e as colunas visíveis, 3 s
    depois da última mudança, para você gravar no banco; e abre do jeito
    salvo.

## Requisitos

- React 18 ou 19
- `@tanstack/react-table` 8 (`^8.20`)
- Tailwind CSS **4**

## Instalação (direto do GitHub)

O pacote ainda não está no npm: instala-se do repositório. Cada versão
publicada é uma **tag** do git (`v0.1.0`, `v0.2.0`…) — um "marcador" que
congela o código daquela versão. O projeto aponta para uma tag e só muda de
versão quando você troca a tag no `package.json`; atualizações na tabela não
entram sozinhas.

```bash
npm install github:lucianozx/tailwind-react-table#v0.5.1 @tanstack/react-table@^8.20
```

No `package.json` do projeto fica assim:

```json
"dependencies": {
  "tailwind-react-table": "github:lucianozx/tailwind-react-table#v0.5.1"
}
```

Para atualizar: troque `#v0.5.1` pela tag nova e rode `npm install`.

> Repositório privado: quem instala (sua máquina, o servidor de build, o CI)
> precisa ter acesso a ele no GitHub (chave SSH ou token). Quando o
> repositório ficar público, isso deixa de ser necessário.

### Tailwind: enxergar as classes do pacote

O Tailwind 4 só gera as classes que encontra nos arquivos do **seu** projeto;
por padrão ele não olha dentro de `node_modules`. Sem o aviso abaixo, a
tabela aparece sem estilo. No CSS principal do projeto (onde está o
`@import "tailwindcss"`), acrescente uma linha `@source` com o caminho até a
pasta `dist` do pacote, **relativo a esse arquivo CSS**:

```css
@import "tailwindcss";
@source "../../node_modules/tailwind-react-table/dist";
```

Exemplo: CSS em `src/app/globals.css` → sobe duas pastas até a raiz →
`../../node_modules/...`. CSS na raiz do projeto → `./node_modules/...`.

## Uso

```tsx
import { DataTable } from "tailwind-react-table";
import type { ColumnDef } from "@tanstack/react-table";

interface Cliente {
  codigo: string;
  nome: string;
  cidade: string;
}

const colunas: ColumnDef<Cliente>[] = [
  { accessorKey: "codigo", header: "Código", size: 120 },
  { accessorKey: "nome", header: "Cliente", size: 220, meta: { elastica: true } },
  { accessorKey: "cidade", header: "Cidade", size: 160 },
];

export function ListaDeClientes({ clientes }: { clientes: Cliente[] }) {
  return <DataTable columns={colunas} data={clientes} getRowId={(c) => c.codigo} />;
}
```

O componente é um Client Component (o pacote já traz `"use client"`): em
Next.js (App Router) pode ser usado direto dentro de páginas do servidor,
passando os dados prontos.

## Cores

Todas opcionais. O que não for passado usa o padrão (tons de `#123F36`):

| Chave | Onde aparece | Padrão |
|---|---|---|
| `primaria` | seta de ordenação, foco, contadores, "Mostrar todas" | `#123F36` |
| `fundo` | fundo da tabela, da busca e dos menus | `#FFFFFF` |
| `fundoCabecalho` | cabeçalho, linha de totais, linha sob o mouse | `#EEF4F2` |
| `borda` | bordas e divisórias | `#D5E1DD` |
| `texto` | texto (as variações claras saem dela com transparência) | `#1A2C28` |

```tsx
<DataTable
  columns={colunas}
  data={dados}
  cores={{ primaria: "#1d4ed8", fundoCabecalho: "#eff6ff", borda: "#bfdbfe" }}
/>
```

Aceita qualquer cor do CSS (`#hex`, `rgb()`, `oklch()`…) **ou uma variável
do tema do projeto** — assim a tabela acompanha o claro/escuro do projeto
sem código extra:

```tsx
<DataTable
  columns={colunas}
  data={dados}
  cores={{
    primaria: "var(--primary)",
    fundo: "var(--background)",
    fundoCabecalho: "var(--muted)",
    borda: "var(--border)",
    texto: "var(--foreground)",
  }}
/>
```

Para usar as mesmas cores em todas as tabelas do projeto, guarde o objeto
numa constante e passe-o em cada uma. `CORES_PADRAO` (exportado) tem os
valores padrão.

## Propriedades

| Propriedade | Tipo | Padrão | Para quê |
|---|---|---|---|
| `columns` | `ColumnDef[]` | — | Colunas (formato do `@tanstack/react-table`) |
| `data` | `T[]` | — | Linhas (já carregadas; tudo é feito no navegador) |
| `getRowId` | `(linha) => string` | índice | Id estável da linha |
| `onRowClick` | `(linha) => void` | — | Linha inteira clicável (mouse, Enter, Espaço) |
| `rowClassName` | `(linha) => string` | — | Classes extras por linha |
| `initialSorting` | `SortingState` | `[]` | Ordenação inicial |
| `initialColumnVisibility` | `VisibilityState` | `{}` | Colunas ocultas de início |
| `initialPageSize` | `number` | `25` | Linhas por página |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Opções de "Linhas por página" |
| `enableGlobalFilter` | `boolean` | `true` | Busca no topo |
| `enableColumnVisibility` | `boolean` | `true` | Menu de colunas |
| `searchPlaceholder` | `string` | "Buscar em todas as colunas..." | Texto da busca |
| `emptyMessage` | `string` | "Nenhum registro encontrado." | Lista vazia |
| `filtros` | `ReactNode` | — | Filtros extras à esquerda, ao lado da busca |
| `toolbarActions` | `ReactNode` | — | Botões extras à direita da barra |
| `rodapeTotais` | `ReactNode` | — | Linha de totais no rodapé |
| `cores` | `Partial<CoresTabela>` | tons de `#123F36` | Cores (ver acima) |
| `className` | `string` | — | Classes extras no contêiner |
| `enableRowSelection` | `boolean \| (linha) => boolean` | `false` | Caixas de seleção; a função libera só algumas linhas |
| `onSelecaoChange` | `(linhas: T[]) => void` | — | Recebe todas as linhas selecionadas a cada mudança |
| `enableColumnResizing` | `boolean` | `false` | Redimensionar colunas arrastando a borda do cabeçalho |
| `enableColumnOrdering` | `boolean` | `false` | Reordenar colunas arrastando a alça do cabeçalho |
| `enableColumnPinning` | `boolean` | `false` | O usuário fixa e solta colunas pelo menu Colunas (botões ⇤ ⇥) |
| `initialState` | `{ columnPinning?: { left?: string[]; right?: string[] } }` | — | Colunas fixas pelo código (formato do MRT); vale com ou sem `enableColumnPinning` |
| `layoutSalvo` | `LayoutTabela \| null` | — | JSON gravado antes: a tabela abre com esse layout |
| `onLayoutChange` | `(layout, "salvar") \| (null, "delete")` | — | Grava o layout depois da espera; `"delete"` vem do botão "Formato padrão" |
| `atrasoLayoutMs` | `number` | `3000` | Espera sem mudanças antes do `onLayoutChange` |
| `enableLastColumnElastic` | `boolean` | `false` | A última coluna visível e não fixa fica com a sobra de largura (segue a posição) |

### Seleção, largura e ordem das colunas

```tsx
const [selecionados, setSelecionados] = useState<Pedido[]>([]);

<DataTable
  columns={colunas}
  data={pedidos}
  getRowId={(p) => p.id}          // recomendado: a seleção é guardada pelo id
  enableRowSelection={(p) => p.status !== "faturado"}
  onSelecaoChange={setSelecionados}
  enableColumnResizing
  enableColumnOrdering
  toolbarActions={
    <button disabled={selecionados.length === 0}>Faturar {selecionados.length}</button>
  }
/>
```

- A caixa do cabeçalho age só sobre as linhas **visíveis**. O que foi
  marcado em outras páginas ou antes de uma busca continua marcado.
- Clicar na caixa (ou teclar Espaço nela) não dispara o `onRowClick`.
- Com `enableColumnResizing`, a tabela passa a ter layout fixo: cada coluna
  fica exatamente com a largura dela (`size`, padrão 150px; mínimo 60px,
  ou o `minSize` da coluna). A sobra vai para a coluna `elastica`, se
  houver (ela não tem alça); se não houver, vai para um espaço vazio no fim
  da tabela.
- **Coluna elástica: por coluna ou por posição.**
  - `meta: { elastica: true }` prende a sobra numa coluna escolhida no
    código, onde quer que ela esteja.
  - `enableLastColumnElastic` (v0.5.1) dá a sobra para a **última coluna
    visível e não fixa**, na ordem da tela. Se o usuário arrastar outra
    coluna para o fim, ocultar a última ou fixar/soltar colunas, a nova
    última passa a ser a elástica, e a que saiu do fim volta para a
    largura dela (a que o usuário deu, ou o `size`). Enquanto é a última,
    ela não tem alça de largura e o mínimo dela é o `size` do código, não
    uma largura que o usuário tenha dado antes: assim a tabela não fica
    presa larga. Coluna fixa nunca é elástica; se todas forem fixas, não
    há elástica e a sobra vai para o espaço vazio.
  - O nome `ultimaColunaElastica`, usado no primeiro commit da v0.5.1,
    ainda funciona, mas está marcado como obsoleto: use
    `enableLastColumnElastic`.
  - As duas se somam: com as duas, as elásticas dividem a sobra. A prop
    não entra no layout salvo (é configuração do código); a elástica é
    recalculada a partir da ordem, da visibilidade e das fixas salvas.
- Sem `onLayoutChange`, a largura e a ordem escolhidas valem só enquanto a
  tela estiver aberta. Para guardá-las, veja a seção abaixo.

### Colunas fixas

```tsx
<DataTable
  columns={colunas}
  data={dados}
  enableColumnPinning
  initialState={{ columnPinning: { left: ["nome"], right: ["action"] } }}
/>
```

- Os ids são os das colunas (`id` ou `accessorKey`). Id que não existe é
  ignorado; uma coluna listada nos dois lados fica só à esquerda.
- Para impedir que uma coluna seja fixada: `enablePinning: false` nela.
- **Fixar só pelo código** (v0.5.0): sem `enableColumnPinning`, o
  `initialState.columnPinning` continua valendo, mas o menu Colunas não
  tem os botões ⇤ ⇥ e o usuário não fixa nem solta nada. O
  `enableColumnPinning` só libera esses botões.

  ```tsx
  <DataTable initialState={{ columnPinning: { right: ["action"] } }} ... />
  ```
- **Coluna fora do menu** (v0.5.0): com `meta: { visibleInShowHideMenu: false }`,
  a coluna não aparece no menu Colunas (nome do MRT). Ela fica visível e
  fixa como o código definiu, mesmo que um layout salvo diga outra coisa,
  e "Mostrar todas"/"Ocultar todas" não mexem nela. Bom para a coluna de
  ações:

  ```tsx
  { id: "action", header: "Ações", size: 80, enableHiding: false,
    meta: { visibleInShowHideMenu: false }, cell: ... }
  ```
- **Coluna fixa não muda de lugar nem de largura** (v0.4.0): ela não tem a
  alça de mover nem a de largura, e fica sempre com o `size` do código,
  mesmo que o usuário a tivesse alargado antes de fixar. Ao soltar, ela
  volta para a largura que ele tinha dado. Para mudar a ordem ou a
  largura de uma fixa, solte-a primeiro.
- Com colunas fixas, a tabela passa a ter layout fixo (cada coluna com o
  `size` exato), porque o deslocamento de cada coluna fixa é a soma das
  larguras das anteriores. Coluna fixa nunca é `elastica`.
- Com seleção de linhas, a coluna das caixas fica fixa junto com as da
  esquerda.
- As colunas soltas se reordenam entre si (arrastar ou setas), sem entrar
  na região das fixas.
- O fundo das células fixas é opaco e acompanha o mouse em cima e a
  seleção. Um `rowClassName` que mude o fundo da linha não chega nas
  células fixas.
- "Restaurar colunas fixas", no menu, volta ao `initialState`.

### Layout salvo (autosave)

A tabela avisa quando o usuário muda a **ordenação**, a **ordem**, a
**largura** ou as **colunas visíveis**. Ela espera 3 segundos sem nenhuma
mudança e chama `onLayoutChange` uma vez, com tudo junto:

```json
{
  "versao": 1,
  "colunasFixas": { "left": ["nome"], "right": [] },
  "ordenacao": [{ "id": "cidade", "desc": false }],
  "ordemColunas": ["cidade", "codigo", "nome"],
  "larguras": { "codigo": 90 },
  "colunasVisiveis": { "telefone": false }
}
```

O JSON guarda só o que difere do padrão: ordem igual à das `columns` vira
`[]`, e só aparecem as larguras mudadas e as colunas com visibilidade fora
do padrão. `colunasFixas` só aparece quando difere do
`initialState.columnPinning`. Para abrir a tela como o usuário deixou, devolva o JSON em
`layoutSalvo`:

```tsx
// página (Server Component): busca o layout do usuário logado
const layout = await buscarLayout(usuario.id, "lista-clientes");
return <ListaClientes layout={layout} />;

// componente cliente
"use client";
import { DataTable, type LayoutTabela } from "tailwind-react-table";
import { apagarLayout, salvarLayout } from "./actions"; // server actions

<DataTable
  columns={colunas}
  data={clientes}
  enableColumnResizing
  enableColumnOrdering
  layoutSalvo={layout}
  onLayoutChange={(layout, acao) =>
    acao === "delete"
      ? apagarLayout("lista-clientes")
      : salvarLayout("lista-clientes", layout)
  }
/>
```

O `onLayoutChange` recebe dois parâmetros:
- `(layout, "salvar")`: grave o layout.
- `(null, "delete")`: o usuário clicou em **Formato padrão**. Apague o
  registro gravado. A tabela já voltou aos valores definidos no código
  (`initialSorting`, ordem e `size` das `columns`, `initialColumnVisibility`
  e `initialState.columnPinning`).

> **Mudança na v0.5.0:** o `initialState.columnPinning` passou a valer
> mesmo sem `enableColumnPinning` (antes era ignorado). Quem passava o
> `initialState` sem ligar a fixação vai ver as colunas fixas.

> **Mudança na v0.4.0:** antes o callback recebia só o layout. Quem vem
> da v0.3.x precisa tratar o `"delete"`; o TypeScript aponta onde, porque
> com `"delete"` o primeiro parâmetro é `null`.

Com `onLayoutChange`, a barra ganha o botão **Formato padrão**, logo
antes do menu Colunas. Ele é só um ícone (⋯, o `ellipsis` do Lucide), com a
dica "Formato padrão" ao passar o mouse ou chegar nele pelo teclado; os
leitores de tela leem esse mesmo nome.
Fica desativado quando a tabela já está no padrão.

Como funciona:
- **Espera (debounce):** cada mudança reinicia a contagem. Arrastar uma
  borda, mover duas colunas e ordenar, tudo dentro do prazo, gera **uma**
  gravação. Mudar e desfazer dentro do prazo não grava nada. Abrir a tela
  também não grava.
- **Saída da tela:** ao trocar de página no app (o componente desmonta) ou
  ao fechar a aba, o que estava esperando é gravado na hora. Ao fechar a
  aba, o navegador pode cancelar uma requisição em andamento; se isso
  importar, use `fetch(..., { keepalive: true })` no seu callback.
- **JSON antigo ou inválido:** o `layoutSalvo` é validado contra as
  colunas atuais. Coluna que não existe mais é ignorada e não atrapalha as
  outras. Coluna nova entra no lugar padrão (ao lado da vizinha original),
  com largura e visibilidade padrão. Valor de tipo errado é descartado,
  largura fica entre o mínimo e o máximo (teto de 4000px), e um JSON
  quebrado abre a tabela no padrão, sem erro.
- **Recursos desligados:** com `enableColumnOrdering`,
  `enableColumnResizing` ou `enableColumnVisibility` desligados, a parte
  correspondente do JSON é ignorada (uma coluna oculta no JSON não fica
  presa escondida sem o menu para mostrá-la).
- **Formato padrão:** volta a tabela na hora, cancela a gravação que
  estava esperando e chama só o `(null, "delete")`. Não grava o layout
  padrão depois. A próxima mudança do usuário volta a gravar normalmente.
- **Erros:** se o callback lançar erro ou a Promise falhar, a tabela
  registra no console (`[DataTable] Falha ao salvar o layout` ou
  `Falha ao apagar o layout`) e continua funcionando; a próxima mudança
  tenta de novo.
- **JSON que chega depois** (buscado no cliente): é aplicado uma vez,
  quando chega, desde que o usuário ainda não tenha mexido na tabela.
  Assim uma resposta atrasada não desfaz uma mudança recente. Para trocar
  o layout de uma tabela já aberta, mude a `key` do componente.

**No servidor** (é responsabilidade do projeto): grave o layout por
usuário e por tabela (ex.: chave `usuarioId + "lista-clientes"`), pegue o
usuário da sessão e não do corpo da requisição, e recuse JSON grande
demais (um layout normal tem menos de 2 KB). A tabela valida o que lê,
mas o banco não deve aceitar qualquer coisa.

### Opções por coluna (`meta`)

| `meta` | Para quê |
|---|---|
| `align: "left" \| "center" \| "right"` | Alinhamento da coluna |
| `label: string` | Nome no menu de colunas (quando o `header` não é texto) |
| `filterText: (linha, valor) => string` | O que a busca enxerga na coluna (ex.: data ISO exibida como `26/07/2026`) |
| `wrap: true` | Quebra linha em vez de cortar com "…" |
| `elastica: true` | A coluna fica com a sobra de largura; as outras ficam exatamente com o `size` |
| `visibleInShowHideMenu: false` | Tira a coluna do menu Colunas; visibilidade e fixação ficam as do código |

Para tirar uma coluna da busca, use `enableGlobalFilter: false` na própria
coluna; para impedir que seja ocultada, `enableHiding: false`.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build      # gera dist/ (ESM, CJS e tipos)
npm test           # teste de fumaça sobre dist/
```

### Página de testes

```bash
npm run demo       # abre em http://localhost:5173 (ou a próxima porta livre)
```

Uma tabela com 1.000 clientes fictícios e um painel para ligar e desligar
cada recurso: busca, colunas, seleção, largura, ordem, colunas fixas (com
o `initialState` editável), linha clicável, filtros, botões e totais,
paletas de cor e o layout salvo (o "banco" é o `localStorage`, com um
botão para reabrir a tabela como uma página nova). Ela importa de `src/`:
salvar uma alteração no componente recarrega a página. Usa o esbuild que
vem com o tsup e o Tailwind pela CDN, então precisa de internet.

A pasta `dist/` **vai para o repositório**: a instalação pelo GitHub usa o
código já compilado. Rode `npm run build` antes de cada commit de versão.

Para publicar uma versão: suba o `version` no `package.json`, rode o build,
faça o commit e crie a tag (`git tag v0.2.0 && git push --tags`).

## Licença

Uso privado por enquanto (`UNLICENSED`). Os ícones seguem o traçado do
[Lucide](https://lucide.dev) (licença ISC).
