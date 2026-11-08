# Tailwind React Table

Tabela de dados para React feita só com **Tailwind CSS**, sobre o
[`@tanstack/react-table`](https://tanstack.com/table) (que cuida da lógica:
ordenar, filtrar, paginar — sem nenhum visual). Sem MUI, sem Emotion e sem
biblioteca de ícones (os ícones são SVG embutidos).

Inspirada no [Material React Table](https://www.material-react-table.com/);
os recursos de lá serão trazidos aos poucos, escolhidos um a um.

## O que já faz (v0.1.0)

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
npm install github:lucianozx/tailwind-react-table#v0.1.0 @tanstack/react-table@^8.20
```

No `package.json` do projeto fica assim:

```json
"dependencies": {
  "tailwind-react-table": "github:lucianozx/tailwind-react-table#v0.1.0"
}
```

Para atualizar: troque `#v0.1.0` pela tag nova e rode `npm install`.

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

### Opções por coluna (`meta`)

| `meta` | Para quê |
|---|---|
| `align: "left" \| "center" \| "right"` | Alinhamento da coluna |
| `label: string` | Nome no menu de colunas (quando o `header` não é texto) |
| `filterText: (linha, valor) => string` | O que a busca enxerga na coluna (ex.: data ISO exibida como `26/07/2026`) |
| `wrap: true` | Quebra linha em vez de cortar com "…" |
| `elastica: true` | A coluna fica com a sobra de largura; as outras ficam exatamente com o `size` |

Para tirar uma coluna da busca, use `enableGlobalFilter: false` na própria
coluna; para impedir que seja ocultada, `enableHiding: false`.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build      # gera dist/ (ESM, CJS e tipos)
npm test           # teste de fumaça sobre dist/
```

A pasta `dist/` **vai para o repositório**: a instalação pelo GitHub usa o
código já compilado. Rode `npm run build` antes de cada commit de versão.

Para publicar uma versão: suba o `version` no `package.json`, rode o build,
faça o commit e crie a tag (`git tag v0.2.0 && git push --tags`).

## Licença

Uso privado por enquanto (`UNLICENSED`). Os ícones seguem o traçado do
[Lucide](https://lucide.dev) (licença ISC).
