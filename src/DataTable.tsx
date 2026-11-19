import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnOrderState,
  type ColumnPinningState,
  type ColumnSizingState,
  type Row,
  type RowData,
  type RowSelectionState,
  type SortingState,
  type Table as TabelaTanstack,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  IconeAnterior,
  IconeArrastar,
  IconeBusca,
  IconeColunas,
  IconeFechar,
  IconeFixarDireita,
  IconeFixarEsquerda,
  IconePrimeira,
  IconeProxima,
  IconeReticencias,
  IconeSetaBaixo,
  IconeSetaCima,
  IconeSetasCimaBaixo,
  IconeUltima,
} from "./icones";
import { variaveisDeCor, type CoresTabela } from "./cores";
import { colunasFolha, estadoDoLayout, limparFixas, type LayoutTabela } from "./layout";
import { useLayoutSalvo, type OnLayoutChange } from "./useLayoutSalvo";

/*
 * DataTable — tabela de dados sobre @tanstack/react-table (headless), com
 * markup e estilo só em Tailwind CSS (sem MUI/Emotion e sem biblioteca de
 * ícones). As cores vêm do parâmetro `cores` (padrão: tons de #123F36):
 *
 *   - filtro único no topo que varre TODAS as colunas visíveis;
 *   - ordenação por coluna (clique alterna asc → desc → nenhuma;
 *     Shift+clique acumula, com o índice aparecendo ao lado da seta);
 *   - paginação no rodapé no mesmo formato do Material React Table ("Linhas por página",
 *     "1–25 de 137", primeira/anterior/próxima/última);
 *   - menu de mostrar/ocultar colunas;
 *   - opcionais (desligados por padrão): seleção de linhas com caixas de
 *     marcação, redimensionar colunas arrastando a borda do cabeçalho e
 *     reordenar colunas arrastando a alça (drag-and-drop nativo do HTML),
 *     fixar colunas à esquerda/direita (position: sticky) e salvar o layout.
 *
 * Tudo client-side: a página busca as linhas no servidor e entrega prontas.
 */

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    /**
     * Texto que o filtro do topo enxerga nesta coluna. Use quando o valor cru
     * não é o que aparece na tela — data ISO exibida como `26/07/2026`,
     * booleano exibido como "Ativo". Sem isso, buscar "26/07" não acharia nada.
     */
    filterText?: (row: TData, value: TValue) => string;
    /** Alinhamento do conteúdo da coluna. Padrão: `left`. */
    align?: "left" | "center" | "right";
    /** Rótulo no menu de colunas. Padrão: o `header`, quando ele é string. */
    label?: string;
    /**
     * Deixa a célula quebrar linha em vez de truncar. Só para conteúdo que
     * precisa aparecer inteiro — o padrão é truncar, porque uma linha com
     * texto longo estica a coluna e empurra as outras para fora da tela.
     */
    wrap?: boolean;
    /**
     * Coluna que fica com a sobra de largura da tabela. Com uma coluna
     * elástica, as DEMAIS ficam exatamente com o `size` delas (layout fixo) e
     * o `size` desta vira a largura mínima. Sem nenhuma elástica, os `size`
     * são só proporções: o navegador reparte a sobra entre todas as colunas.
     */
    elastica?: boolean;
    /**
     * `false` tira a coluna do menu Colunas (nome do Material React Table).
     * O usuário não a oculta nem a fixa/solta: ela fica como o código definiu
     * (`initialColumnVisibility`, `initialState.columnPinning`), mesmo que um
     * layout salvo diga outra coisa. Útil para a coluna de ações. Padrão: `true`.
     */
    visibleInShowHideMenu?: boolean;
  }
}

/** Tira acentos e caixa para o filtro casar "Sao" com "São". */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Filtro global: roda por coluna e o TanStack faz o OR entre elas, então basta
 * o termo bater em uma coluna visível para a linha ficar.
 */
function filtroGlobal<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: string,
): boolean {
  const busca = normalizar(String(filterValue ?? "").trim());
  if (!busca) return true;

  const coluna = row
    .getAllCells()
    .find((cell) => cell.column.id === columnId)?.column;
  const meta = coluna?.columnDef.meta;
  const valor = row.getValue(columnId);
  const texto = meta?.filterText
    ? meta.filterText(row.original, valor)
    : String(valor ?? "");

  return normalizar(texto).includes(busca);
}

function rotuloDaColuna<TData extends RowData, TValue>(
  coluna: Column<TData, TValue>,
): string {
  const { meta, header } = coluna.columnDef;
  if (meta?.label) return meta.label;
  if (typeof header === "string") return header;
  return coluna.id;
}

/** Campo de busca do topo. */
const CLASSE_BUSCA =
  "block w-full rounded-md border border-(--trt-borda) bg-(--trt-fundo) py-2 pr-9 pl-9 text-sm text-(--trt-texto) placeholder:text-(--trt-texto)/40 focus:border-(--trt-primaria) focus:ring-1 focus:ring-(--trt-primaria) focus:outline-none";

const ALINHAMENTO = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

/** Borda (só a linha, sem sombra) na beirada das colunas fixas, separando do que rola por baixo. */
const SOMBRA_FIXA_ESQUERDA = "shadow-[inset_-1px_0_0_var(--trt-borda)]";
const SOMBRA_FIXA_DIREITA = "shadow-[inset_1px_0_0_var(--trt-borda)]";
/** Fundos opacos das células fixas (equivalentes às cores com transparência da linha). */
const FUNDO_FIXO_SELECIONADO = "bg-[color-mix(in_oklab,var(--trt-primaria)_10%,var(--trt-fundo))]";
const FUNDO_FIXO_HOVER =
  "group-hover/linha:bg-[color-mix(in_oklab,var(--trt-fundo-cabecalho)_60%,var(--trt-fundo))]";
const FUNDO_FIXO_HOVER_CLICAVEL =
  "group-hover/linha:bg-(--trt-fundo-cabecalho) group-focus/linha:bg-(--trt-fundo-cabecalho)";

/** Largura da coluna das caixas de marcação (seleção de linhas). */
const LARGURA_SELECAO = 44;
/** Menor largura que o redimensionamento permite. */
const LARGURA_MINIMA_COLUNA = 60;
/** Quanto as setas do teclado aumentam/diminuem a coluna na alça de largura. */
const PASSO_TECLADO = 10;

/**
 * Move a coluna `origem` para a posição de `destino`. Indo para a direita ela
 * fica depois do destino; indo para a esquerda, antes — o mesmo lado que o
 * indicador de soltura mostra no cabeçalho.
 */
function moverNaOrdem(ordem: string[], origem: string, destino: string): string[] {
  const de = ordem.indexOf(origem);
  const para = ordem.indexOf(destino);
  if (de < 0 || para < 0 || de === para) return ordem;
  const nova = [...ordem];
  nova.splice(de, 1);
  nova.splice(para, 0, origem);
  return nova;
}

export interface DataTableProps<TData extends RowData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  /** Id estável da linha. Sem isso o TanStack usa o índice. */
  getRowId?: (row: TData) => string;
  /** Torna a linha inteira clicável (com suporte a Enter/Espaço no teclado). */
  onRowClick?: (row: TData) => void;
  /** Classes extras por linha (ex.: esmaecer registro desativado). */
  rowClassName?: (row: TData) => string;
  initialSorting?: SortingState;
  initialColumnVisibility?: VisibilityState;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  enableGlobalFilter?: boolean;
  enableColumnVisibility?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  /** Botões extras à direita da barra superior (ex.: "Exportar CSV"). */
  toolbarActions?: React.ReactNode;
  /** Filtros extras à esquerda, ao lado da busca (ex.: status, período). */
  filtros?: React.ReactNode;
  /** Linha de totais no rodapé da tabela (ex.: soma de valores). */
  rodapeTotais?: React.ReactNode;
  /**
   * Cores da tabela (todas opcionais; o que faltar usa o padrão, tons de
   * #123F36). Aceita qualquer cor do CSS ou variável do tema do projeto,
   * ex.: `{ primaria: "var(--primary)" }`.
   */
  cores?: Partial<CoresTabela>;
  className?: string;
  /**
   * Caixas de marcação para selecionar linhas. A caixa do cabeçalho marca ou
   * desmarca todas as linhas **visíveis** (as da página atual, já filtradas).
   * A seleção continua ao trocar de página ou de busca. Aceita uma função
   * para liberar só algumas linhas (as outras ficam com a caixa desativada).
   * Padrão: `false`.
   */
  enableRowSelection?: boolean | ((linha: TData) => boolean);
  /** Chamado a cada mudança na seleção, com todas as linhas selecionadas. */
  onSelecaoChange?: (linhas: TData[]) => void;
  /**
   * Redimensionar colunas arrastando a borda direita do cabeçalho (ou com as
   * setas ←/→ do teclado na alça). Duplo clique na alça volta ao `size`
   * original. Padrão: `false`.
   */
  enableColumnResizing?: boolean;
  /**
   * Reordenar colunas arrastando a alça (⋮⋮) do cabeçalho, ou com as setas
   * ←/→ do teclado com a alça em foco. O menu de colunas ganha "Restaurar
   * ordem". Padrão: `false`.
   */
  enableColumnOrdering?: boolean;
  /**
   * Layout salvo (o JSON que o `onLayoutChange` entregou antes), para abrir
   * a tabela como o usuário deixou. É validado: coluna que não existe mais é
   * ignorada, coluna nova e valor inválido ficam com o padrão. Lido na
   * montagem; se chegar depois (busca no cliente), é aplicado uma vez, desde
   * que o usuário ainda não tenha mexido. Para trocar depois, mude a `key`.
   */
  layoutSalvo?: LayoutTabela | Record<string, unknown> | null;
  /**
   * Gravação do layout (ordenação, ordem, larguras, colunas visíveis e
   * fixas). Recebe dois parâmetros:
   *
   *  - `(layout, "salvar")`: depois de `atrasoLayoutMs` sem nenhuma mudança
   *    (e na hora, ao sair da tela ou fechar a aba) — grave o layout;
   *  - `(null, "delete")`: o usuário clicou em "Formato padrão" — apague
   *    o registro gravado. A tabela já voltou aos valores do código.
   *
   * Com esta prop, a barra ganha o botão "Formato padrão" antes do menu
   * de colunas. Pode devolver Promise; erro vai para o console e não quebra
   * a tabela.
   */
  onLayoutChange?: OnLayoutChange;
  /** Espera, em ms, sem mudanças antes de chamar `onLayoutChange`. Padrão: 3000. */
  atrasoLayoutMs?: number;
  /**
   * Deixa o usuário fixar e soltar colunas pelo menu Colunas (botões ⇤ e ⇥).
   * Colunas fixas não rolam na horizontal. Para fixar só pelo código, sem os
   * botões, use apenas `initialState.columnPinning`. Para impedir uma coluna,
   * use `enablePinning: false` nela. Padrão: `false`.
   */
  enableColumnPinning?: boolean;
  /**
   * Estado inicial, no formato do Material React Table. Por enquanto:
   * `columnPinning: { left: ["nome"], right: ["action"] }`. Vale mesmo sem
   * `enableColumnPinning` (aí a fixação é só do código e o usuário não a
   * muda); ids de colunas que não existem são ignorados.
   */
  initialState?: { columnPinning?: ColumnPinningState };
  /**
   * A última coluna visível e não fixa, na ordem da tela, fica com a sobra
   * de largura da tabela, como uma coluna com `meta.elastica`. Ela segue a
   * posição: se o usuário reordenar, ocultar, fixar ou soltar colunas, a
   * nova última passa a ser a elástica, e a que saiu do fim volta para a
   * largura dela. Enquanto é a última, não tem alça de largura e o mínimo
   * dela é o `size` do código. Soma-se às colunas com `meta.elastica` (as
   * elásticas dividem a sobra). Não entra no layout salvo. Padrão: `false`.
   */
  enableLastColumnElastic?: boolean;
  /** @deprecated Nome da v0.5.1; use `enableLastColumnElastic`. */
  ultimaColunaElastica?: boolean;
}

/** Caixa de marcação com suporte ao estado "parcial" (indeterminate). */
function CaixaMarcacao({
  indeterminada = false,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { indeterminada?: boolean }) {
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminada;
  }, [indeterminada]);
  return (
    <input
      ref={ref}
      type="checkbox"
      className="size-4 cursor-pointer align-middle accent-(--trt-primaria) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) disabled:cursor-not-allowed disabled:opacity-40"
      {...props}
    />
  );
}

export function DataTable<TData extends RowData, TValue>({
  columns,
  data,
  getRowId,
  onRowClick,
  rowClassName,
  initialSorting = [],
  initialColumnVisibility = {},
  initialPageSize = 25,
  pageSizeOptions = [10, 25, 50, 100],
  enableGlobalFilter = true,
  enableColumnVisibility = true,
  searchPlaceholder = "Buscar em todas as colunas...",
  emptyMessage = "Nenhum registro encontrado.",
  toolbarActions,
  filtros,
  rodapeTotais,
  cores,
  className = "",
  enableRowSelection = false,
  onSelecaoChange,
  enableColumnResizing = false,
  enableColumnOrdering = false,
  layoutSalvo,
  onLayoutChange,
  atrasoLayoutMs = 3000,
  enableColumnPinning = false,
  initialState,
  enableLastColumnElastic: lastColumnElasticProp,
  ultimaColunaElastica,
}: DataTableProps<TData, TValue>) {
  // Valida o JSON salvo contra as colunas atuais (coluna removida é
  // ignorada; coluna nova fica com o padrão).
  const infoColunas = colunasFolha(columns, LARGURA_MINIMA_COLUNA);
  // Fixas do código valem mesmo sem `enableColumnPinning` (essa prop só
  // libera os botões de fixar/soltar no menu).
  const fixasPadrao = limparFixas(initialState?.columnPinning, infoColunas);
  const calcularLayout = (bruto: unknown) =>
    estadoDoLayout(
      bruto,
      infoColunas,
      {
        sorting: initialSorting,
        columnOrder: [],
        columnSizing: {},
        columnVisibility: initialColumnVisibility,
        columnPinning: fixasPadrao,
      },
      {
        ocultar: enableColumnVisibility,
        reordenar: enableColumnOrdering,
        redimensionar: enableColumnResizing,
        fixar: enableColumnPinning,
      },
    );
  const [estadoInicial] = React.useState(() => calcularLayout(layoutSalvo));
  // Valores definidos no código (sem layout salvo): é para onde "Formato padrão" volta.
  const estadoPadrao = calcularLayout(undefined);

  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [columnSizing, setColumnSizing] = React.useState<ColumnSizingState>(
    estadoInicial.columnSizing,
  );
  const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>(
    estadoInicial.columnOrder,
  );
  // Reordenação por arrastar: coluna sendo arrastada e coluna sob o mouse.
  const [arrastando, setArrastando] = React.useState<string | null>(null);
  const [alvoSoltura, setAlvoSoltura] = React.useState<string | null>(null);
  const raizRef = React.useRef<HTMLDivElement>(null);
  const [sorting, setSorting] = React.useState<SortingState>(estadoInicial.sorting);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    estadoInicial.columnVisibility,
  );
  const [columnPinning, setColumnPinning] = React.useState<ColumnPinningState>(
    estadoInicial.columnPinning,
  );

  // Liga a dica do botão "Formato padrão" a ele (aria-describedby).
  const idDica = `trt-dica-${React.useId().replace(/:/g, "")}`;
  const { restaurarPadrao, estaNoPadrao } = useLayoutSalvo({
    estado: { sorting, columnOrder, columnSizing, columnVisibility, columnPinning },
    aplicarEstado: (e) => {
      setColumnPinning(e.columnPinning);
      setSorting(e.sorting);
      setColumnOrder(e.columnOrder);
      setColumnSizing(e.columnSizing);
      setColumnVisibility(e.columnVisibility);
    },
    layoutSalvo,
    calcular: calcularLayout,
    estadoPadrao,
    padrao: {
      ids: infoColunas.map((c) => c.id),
      visibilidade: initialColumnVisibility,
      fixas: fixasPadrao,
    },
    onLayoutChange,
    atrasoMs: atrasoLayoutMs,
  });
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  // O ESLint avisa "Compilation Skipped: Use of incompatible library" aqui: o
  // React Compiler não memoiza componentes que usam `useReactTable`, porque a
  // API devolve funções novas a cada render. É esperado e recomendado pela
  // própria TanStack — não tente "consertar" com useMemo/useCallback.
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
      columnVisibility,
      pagination,
      rowSelection,
      columnSizing,
      columnOrder,
      columnPinning,
    },
    getRowId: getRowId ? (row) => getRowId(row) : undefined,
    globalFilterFn: filtroGlobal,
    // Por padrão o TanStack só deixa entrar no filtro global as colunas cujo
    // primeiro valor é string ou number — booleano e Date ficariam de fora, e
    // o `meta.filterText` dessas colunas nunca rodaria. Aqui liberamos todas
    // as que têm accessor; para excluir uma, use `enableGlobalFilter: false`
    // na própria coluna.
    getColumnCanGlobalFilter: () => true,
    // Filtrar mantendo a página 4 aberta mostraria "nenhum resultado" com
    // resultados existindo — volta pra primeira sempre que a busca muda.
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater as string);
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    onRowSelectionChange: (updater) => {
      const nova = typeof updater === "function" ? updater(rowSelection) : updater;
      setRowSelection(nova);
      avisarSelecao(nova);
    },
    onColumnSizingChange: setColumnSizing,
    onColumnOrderChange: setColumnOrder,
    onColumnPinningChange: setColumnPinning,
    enableColumnPinning,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableGlobalFilter,
    enableHiding: enableColumnVisibility,
    enableMultiSort: true,
    enableRowSelection:
      typeof enableRowSelection === "function"
        ? (row) => enableRowSelection(row.original)
        : enableRowSelection,
    enableMultiRowSelection: true,
    enableColumnResizing,
    // "onChange": a coluna acompanha o mouse enquanto arrasta.
    columnResizeMode: "onChange",
    defaultColumn: enableColumnResizing ? { minSize: LARGURA_MINIMA_COLUNA } : undefined,
  });

  function avisarSelecao(selecao: RowSelectionState): void {
    if (!onSelecaoChange) return;
    const porId = table.getCoreRowModel().rowsById;
    const linhas: TData[] = [];
    for (const [id, marcada] of Object.entries(selecao)) {
      const linha = porId[id];
      if (marcada && linha) linhas.push(linha.original);
    }
    onSelecaoChange(linhas);
  }

  /** Move a coluna e devolve o foco à alça dela (o React move o nó no DOM). */
  function moverColuna(origem: string, destino: string, focar = false): void {
    // Coluna fixa: a ordem dela é a da lista de fixas daquele lado.
    const lado = table.getColumn(origem)?.getIsPinned();
    if (lado) {
      table.setColumnPinning((p) => ({ ...p, [lado]: moverNaOrdem(p[lado] ?? [], origem, destino) }));
    } else {
      const ordemAtual = table.getAllLeafColumns().map((c) => c.id);
      table.setColumnOrder(moverNaOrdem(ordemAtual, origem, destino));
    }
    if (focar) {
      requestAnimationFrame(() => {
        raizRef.current
          ?.querySelector<HTMLElement>(`[data-trt-mover="${CSS.escape(origem)}"]`)
          ?.focus();
      });
    }
  }

  const totalFiltrado = table.getFilteredRowModel().rows.length;
  const totalBruto = data.length;
  const primeira = totalFiltrado === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const ultima = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalFiltrado);
  const temSelecao = enableRowSelection !== false;
  const qtdSelecionadas = temSelecao ? table.getSelectedRowModel().rows.length : 0;
  // O estado de fixação só tem colunas quando o código (`initialState`) ou o
  // usuário (com `enableColumnPinning`) fixou alguma: ele é a fonte da verdade.
  const fixasEsquerda = table.getLeftVisibleLeafColumns();
  const fixasDireita = table.getRightVisibleLeafColumns();
  const temFixas = fixasEsquerda.length > 0 || fixasDireita.length > 0;
  // Com `enableLastColumnElastic`, a última do centro (visível e não fixa, na
  // ordem da tela) também é elástica; recalculada a cada render, ela segue
  // a reordenação, a visibilidade e a fixação. Se todas forem fixas, não há.
  const centro = table.getCenterVisibleLeafColumns();
  const enableLastColumnElastic = lastColumnElasticProp ?? ultimaColunaElastica ?? false;
  const idUltimaElastica = enableLastColumnElastic ? centro[centro.length - 1]?.id : undefined;
  const ehElasticaPorPosicao = (c: Column<TData, unknown>) =>
    idUltimaElastica !== undefined && c.id === idUltimaElastica;
  // Coluna fixa nunca é elástica: o `sticky` precisa da largura exata dela.
  const ehElastica = (c: Column<TData, unknown>) =>
    (!!c.columnDef.meta?.elastica || ehElasticaPorPosicao(c)) && !c.getIsPinned();
  // Com coluna elástica: layout fixo (larguras exatas) e largura mínima da
  // tabela = soma dos `size` — abaixo disso, rola na horizontal.
  const temElastica = table.getVisibleLeafColumns().some(ehElastica);
  // Larguras exatas (getSize) quando redimensiona ou fixa colunas: o
  // deslocamento do `sticky` é a soma das larguras das fixas anteriores.
  const larguraExata = enableColumnResizing || temFixas;
  // Sem coluna elástica, uma coluna vazia fica com a sobra (antes das fixas à
  // direita, para elas ficarem encostadas na borda). Sem ela, o layout fixo
  // repartiria a sobra entre todas as colunas.
  const temPreenchimento = larguraExata && !temElastica;
  const ehFixa = (c: Column<TData, unknown>) => !!c.getIsPinned();
  // Coluna fixa fica sempre com o `size` do código: não redimensiona nem
  // usa a largura que o usuário tinha dado antes de fixá-la (ao soltar,
  // ela volta para essa largura).
  const larguraDoCodigo = (c: Column<TData, unknown>) => c.columnDef.size ?? 150;
  // A elástica por posição conta com o `size` do código (não o alargado pelo
  // usuário): uma coluna alargada e depois levada para o fim não prende a
  // tabela larga. Ao sair do fim, ela volta para getSize().
  const larguraDaColuna = (c: Column<TData, unknown>) =>
    ehFixa(c) || ehElasticaPorPosicao(c)
      ? larguraDoCodigo(c)
      : larguraExata
        ? c.getSize()
        : (c.columnDef.size ?? 150);
  // Deslocamento do `sticky` de cada fixa: soma das larguras do código das
  // fixas anteriores (à esquerda, depois da coluna das caixas) ou seguintes
  // (à direita). Calculado aqui, e não com getStart/getAfter do TanStack,
  // porque esses usam a largura redimensionada.
  const deslocamento = new Map<string, number>();
  {
    let soma = temSelecao ? LARGURA_SELECAO : 0;
    for (const c of fixasEsquerda) {
      deslocamento.set(c.id, soma);
      soma += larguraDoCodigo(c);
    }
    soma = 0;
    for (const c of [...fixasDireita].reverse()) {
      deslocamento.set(c.id, soma);
      soma += larguraDoCodigo(c);
    }
  }
  const larguraMinima =
    temElastica || larguraExata
      ? table.getVisibleLeafColumns().reduce((soma, c) => soma + larguraDaColuna(c), 0) +
        (temSelecao ? LARGURA_SELECAO : 0)
      : undefined;
  const colunasVisiveis =
    table.getVisibleLeafColumns().length + (temSelecao ? 1 : 0) + (temPreenchimento ? 1 : 0);
  const multiOrdenacao = sorting.length > 1;
  // Ordem na tela: fixas à esquerda, centro, fixas à direita.
  const ordemVisivel = [
    ...table.getLeftVisibleLeafColumns(),
    ...table.getCenterVisibleLeafColumns(),
    ...table.getRightVisibleLeafColumns(),
  ].map((c) => c.id);
  const ladoDe = (id: string) =>
    table.getColumn(id)?.getIsPinned() || "centro";
  const ultimaEsquerda = fixasEsquerda[fixasEsquerda.length - 1]?.id;
  const primeiraDireita = fixasDireita[0]?.id;
  // A coluna das caixas acompanha as fixas à esquerda (senão ficaria por baixo delas).
  const selecaoFixa = temSelecao && fixasEsquerda.length > 0;

  /** Posição `sticky` e borda/sombra da coluna fixa (ou nada, se não for fixa). */
  function fixacao(column: Column<TData, unknown>): { style: React.CSSProperties; classe: string } {
    const lado = column.getIsPinned();
    if (lado === "left") {
      return {
        style: { position: "sticky", left: deslocamento.get(column.id) ?? 0 },
        classe: `z-[2] ${column.id === ultimaEsquerda ? SOMBRA_FIXA_ESQUERDA : ""}`,
      };
    }
    if (lado === "right") {
      return {
        style: { position: "sticky", right: deslocamento.get(column.id) ?? 0 },
        classe: `z-[2] ${column.id === primeiraDireita ? SOMBRA_FIXA_DIREITA : ""}`,
      };
    }
    return { style: {}, classe: "" };
  }

  /**
   * Fundo das células fixas: precisa ser opaco (o conteúdo rola por baixo),
   * então as cores da linha (seleção, mouse em cima) são misturadas com o
   * fundo em vez de usar transparência.
   */
  function fundoFixo(selecionada: boolean): string {
    const base = selecionada && temSelecao ? FUNDO_FIXO_SELECIONADO : "bg-(--trt-fundo)";
    const hover = onRowClick ? FUNDO_FIXO_HOVER_CLICAVEL : FUNDO_FIXO_HOVER;
    return `${base} ${hover}`;
  }

  /** Coloca a coluna de sobra antes das fixas à direita. */
  function comPreenchimento(
    itens: React.ReactNode[],
    colunasDaLinha: Column<TData, unknown>[],
    extra: React.ReactNode,
  ): React.ReactNode[] {
    if (!extra) return itens;
    const i = colunasDaLinha.findIndex((c) => c.getIsPinned() === "right");
    const posicao = i < 0 ? itens.length : i;
    return [...itens.slice(0, posicao), extra, ...itens.slice(posicao)];
  }
  const qtdGruposCabecalho = table.getHeaderGroups().length;
  const temBarra = !!(
    enableGlobalFilter ||
    enableColumnVisibility ||
    enableColumnPinning ||
    onLayoutChange ||
    toolbarActions ||
    filtros
  );

  return (
    <div
      ref={raizRef}
      style={variaveisDeCor(cores)}
      // Sem overflow-hidden: o menu "Colunas" e as dicas saem da tabela (com
      // poucas linhas eram cortados na borda). Os cantos ficam por conta de
      // quem encosta neles: a barra e o rodapé não têm fundo próprio; sem a
      // barra, a área da tabela recorta o cabeçalho (rounded-t-2xl abaixo).
      className={`rounded-2xl border border-(--trt-borda) bg-(--trt-fundo) text-(--trt-texto) shadow-sm ${className}`}
    >
      {/* ── Barra superior: busca global + menu de colunas ── */}
      {temBarra && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--trt-borda) px-4 py-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {enableGlobalFilter ? (
            <div className="relative min-w-0 flex-1 sm:max-w-xs">
              <IconeBusca
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-(--trt-texto)/50"
              />
              <input
                type="search"
                value={globalFilter}
                onChange={(e) => table.setGlobalFilter(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label="Buscar em todas as colunas"
                className={CLASSE_BUSCA}
              />
              {globalFilter !== "" && (
                <button
                  type="button"
                  onClick={() => table.setGlobalFilter("")}
                  aria-label="Limpar busca"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-(--trt-texto)/60 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto)"
                >
                  <IconeFechar className="size-4" />
                </button>
              )}
            </div>
          ) : null}
          {filtros}
          </div>

          <div className="flex items-center gap-2">
            {toolbarActions}
            {onLayoutChange && (
              // O span segura a dica: botão desativado não recebe eventos do
              // mouse, mas o :hover do span continua funcionando.
              <span className="group/dica relative inline-flex">
                <button
                  type="button"
                  onClick={restaurarPadrao}
                  disabled={estaNoPadrao}
                  // Só ícone: o nome vai no aria-label e na dica abaixo.
                  aria-label="Formato padrão"
                  aria-describedby={idDica}
                  className="inline-flex items-center rounded-md border border-(--trt-borda) bg-(--trt-fundo) p-2 text-(--trt-texto) transition-colors hover:bg-(--trt-fundo-cabecalho) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-(--trt-fundo)"
                >
                  <IconeReticencias className="size-5" />
                </button>
                <span
                  id={idDica}
                  role="tooltip"
                  className="pointer-events-none absolute top-full left-1/2 z-30 mt-1.5 -translate-x-1/2 rounded-md bg-(--trt-texto) px-2 py-1 text-xs font-medium whitespace-nowrap text-(--trt-fundo) opacity-0 shadow-md transition-opacity duration-150 group-focus-within/dica:opacity-100 group-hover/dica:opacity-100"
                >
                  Formato padrão
                </span>
              </span>
            )}
            {(enableColumnVisibility || enableColumnPinning) && (
              <MenuColunas
                table={table}
                ocultar={enableColumnVisibility}
                fixar={enableColumnPinning}
                onRestaurarOrdem={
                  enableColumnOrdering && columnOrder.length > 0
                    ? () => table.resetColumnOrder(true)
                    : undefined
                }
                onRestaurarFixas={
                  enableColumnPinning &&
                  JSON.stringify(columnPinning) !== JSON.stringify(fixasPadrao)
                    ? () => table.setColumnPinning(fixasPadrao)
                    : undefined
                }
              />
            )}
          </div>
        </div>
      )}

      {/* ── Tabela ── */}
      <div className={`overflow-x-auto ${temBarra ? "" : "rounded-t-2xl"}`}>
        <table
          className={`w-full border-collapse text-sm ${temElastica || larguraExata ? "table-fixed" : ""} ${
            table.getState().columnSizingInfo.isResizingColumn ? "cursor-col-resize select-none" : ""
          }`}
          style={larguraMinima ? { minWidth: larguraMinima } : undefined}
        >
          <thead className="bg-(--trt-fundo-cabecalho)">
            {table.getHeaderGroups().map((headerGroup, indiceGrupo) => (
              <tr key={headerGroup.id}>
                {temSelecao && indiceGrupo === 0 && (
                  <th
                    scope="col"
                    rowSpan={qtdGruposCabecalho}
                    style={{ width: LARGURA_SELECAO, ...(selecaoFixa ? { position: "sticky", left: 0 } : {}) }}
                    className={`px-3 py-2.5 text-center ${selecaoFixa ? "z-[2] bg-(--trt-fundo-cabecalho)" : ""}`}
                  >
                    {/* Marca/desmarca só as linhas visíveis: as da página atual, já filtradas. */}
                    <CaixaMarcacao
                      checked={table.getIsAllPageRowsSelected()}
                      indeterminada={table.getIsSomePageRowsSelected()}
                      onChange={table.getToggleAllPageRowsSelectedHandler()}
                      disabled={table.getRowModel().rows.length === 0}
                      aria-label="Selecionar todas as linhas visíveis"
                      title="Selecionar todas as linhas visíveis"
                    />
                  </th>
                )}
                {comPreenchimento(headerGroup.headers.map((header) => {
                  const { column } = header;
                  const align = column.columnDef.meta?.align ?? "left";
                  const ordenacao = column.getIsSorted();
                  const elastica = ehElastica(column);
                  const fixa = fixacao(column);
                  // A elástica fica sem largura: o layout fixo dá a ela a sobra.
                  const largura = elastica
                    ? undefined
                    : ehFixa(column)
                      ? larguraDoCodigo(column)
                      : larguraExata
                        ? header.getSize()
                        : column.columnDef.size;
                  const rotulo = rotuloDaColuna(column);
                  // Sem alça de largura: a elástica (a largura dela é a sobra
                  // da tabela) e a fixa (fica com o `size` do código).
                  const podeRedimensionar =
                    enableColumnResizing &&
                    !elastica &&
                    !ehFixa(column) &&
                    !header.isPlaceholder &&
                    column.getCanResize();
                  // Coluna fixa não tem alça de mover: fica onde foi fixada.
                  const podeMover =
                    enableColumnOrdering &&
                    !ehFixa(column) &&
                    !header.isPlaceholder &&
                    header.subHeaders.length === 0;
                  // Linha vertical do lado em que a coluna arrastada vai entrar.
                  const indicadorSoltura =
                    arrastando && arrastando !== column.id && alvoSoltura === column.id
                      ? ordemVisivel.indexOf(arrastando) < ordemVisivel.indexOf(column.id)
                        ? "shadow-[inset_-3px_0_0_var(--trt-primaria)]"
                        : "shadow-[inset_3px_0_0_var(--trt-primaria)]"
                      : "";

                  const conteudo = header.isPlaceholder ? null : column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={column.getToggleSortingHandler()}
                          title="Ordenar (Shift+clique para somar colunas)"
                          className={`inline-flex items-center gap-1.5 rounded-md py-0.5 transition-colors hover:text-(--trt-primaria) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) ${
                            align === "right"
                              ? "flex-row-reverse"
                              : align === "center"
                                ? "mx-auto"
                                : ""
                          }`}
                        >
                          {flexRender(column.columnDef.header, header.getContext())}
                          {ordenacao === "asc" ? (
                            <IconeSetaCima className="size-3.5 text-(--trt-primaria)" />
                          ) : ordenacao === "desc" ? (
                            <IconeSetaBaixo className="size-3.5 text-(--trt-primaria)" />
                          ) : (
                            <IconeSetasCimaBaixo className="size-3.5 text-(--trt-texto)/40" />
                          )}
                          {multiOrdenacao && ordenacao && (
                            <span className="rounded-full bg-(--trt-primaria)/15 px-1.5 text-[10px] leading-4 font-semibold text-(--trt-primaria)">
                              {column.getSortIndex() + 1}
                            </span>
                          )}
                        </button>
                      ) : (
                        flexRender(column.columnDef.header, header.getContext())
                      );

                  return (
                    <th
                      key={header.id}
                      scope="col"
                      colSpan={header.colSpan > 1 ? header.colSpan : undefined}
                      style={
                        largura || fixa.classe
                          ? { ...(largura ? { width: largura } : {}), ...fixa.style }
                          : undefined
                      }
                      aria-sort={
                        ordenacao === "asc"
                          ? "ascending"
                          : ordenacao === "desc"
                            ? "descending"
                            : undefined
                      }
                      onDragOver={
                        podeMover
                          ? (e) => {
                              if (!arrastando || arrastando === column.id) return;
                              // Só reordena dentro da mesma região (fixas à esquerda, centro, fixas à direita).
                              if (ladoDe(arrastando) !== ladoDe(column.id)) return;
                              e.preventDefault();
                              e.dataTransfer.dropEffect = "move";
                              if (alvoSoltura !== column.id) setAlvoSoltura(column.id);
                            }
                          : undefined
                      }
                      onDrop={
                        podeMover
                          ? (e) => {
                              e.preventDefault();
                              if (
                                arrastando &&
                                arrastando !== column.id &&
                                ladoDe(arrastando) === ladoDe(column.id)
                              ) {
                                moverColuna(arrastando, column.id);
                              }
                              setArrastando(null);
                              setAlvoSoltura(null);
                            }
                          : undefined
                      }
                      className={`px-4 py-2.5 font-semibold whitespace-nowrap text-(--trt-texto) ${ALINHAMENTO[align]} ${
                        podeRedimensionar ? "relative" : ""
                      } ${enableColumnResizing ? "overflow-hidden" : ""} ${
                        arrastando === column.id ? "opacity-50" : ""
                      } ${fixa.classe ? `${fixa.classe} bg-(--trt-fundo-cabecalho)` : ""} ${indicadorSoltura}`}
                    >
                      {podeMover ? (
                        <div
                          className={`flex min-w-0 items-center gap-1 ${
                            align === "right"
                              ? "justify-end"
                              : align === "center"
                                ? "justify-center"
                                : ""
                          }`}
                        >
                          {/* span e não button: o Firefox não inicia o arrasto a partir de <button>. */}
                          <span
                            role="button"
                            tabIndex={0}
                            draggable
                            data-trt-mover={column.id}
                            aria-label={`Mover a coluna ${rotulo} (setas esquerda e direita)`}
                            title="Arraste para reordenar (ou use as setas ← →)"
                            onDragStart={(e) => {
                              e.dataTransfer.effectAllowed = "move";
                              e.dataTransfer.setData("text/plain", column.id);
                              const th = e.currentTarget.closest("th");
                              if (th) e.dataTransfer.setDragImage(th, 16, 16);
                              setArrastando(column.id);
                            }}
                            onDragEnd={() => {
                              setArrastando(null);
                              setAlvoSoltura(null);
                            }}
                            onKeyDown={(e) => {
                              const i = ordemVisivel.indexOf(column.id);
                              const vizinho =
                                e.key === "ArrowLeft"
                                  ? ordemVisivel[i - 1]
                                  : e.key === "ArrowRight"
                                    ? ordemVisivel[i + 1]
                                    : undefined;
                              if (vizinho && ladoDe(vizinho) === ladoDe(column.id)) {
                                e.preventDefault();
                                moverColuna(column.id, vizinho, true);
                              }
                            }}
                            className="-ml-1.5 shrink-0 cursor-grab rounded p-0.5 text-(--trt-texto)/35 transition-colors hover:text-(--trt-texto)/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) active:cursor-grabbing"
                          >
                            <IconeArrastar className="size-3.5" />
                          </span>
                          {conteudo}
                        </div>
                      ) : (
                        conteudo
                      )}

                      {podeRedimensionar && (
                        <div
                          role="separator"
                          aria-orientation="vertical"
                          aria-label={`Largura da coluna ${rotulo} (setas esquerda e direita)`}
                          aria-valuenow={header.getSize()}
                          aria-valuemin={column.columnDef.minSize ?? LARGURA_MINIMA_COLUNA}
                          tabIndex={0}
                          title="Arraste para mudar a largura (duplo clique volta ao padrão)"
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          onDoubleClick={() => column.resetSize()}
                          onKeyDown={(e) => {
                            const delta =
                              e.key === "ArrowLeft"
                                ? -PASSO_TECLADO
                                : e.key === "ArrowRight"
                                  ? PASSO_TECLADO
                                  : 0;
                            if (!delta) return;
                            e.preventDefault();
                            const minimo = column.columnDef.minSize ?? LARGURA_MINIMA_COLUNA;
                            const maximo = column.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER;
                            const nova = Math.min(maximo, Math.max(minimo, column.getSize() + delta));
                            table.setColumnSizing((s) => ({ ...s, [column.id]: nova }));
                          }}
                          className="group/alca absolute top-0 right-0 z-[1] flex h-full w-2.5 cursor-col-resize touch-none justify-end select-none focus:outline-none"
                        >
                          <span
                            className={`h-full w-0.5 transition-colors group-hover/alca:bg-(--trt-primaria) group-focus-visible/alca:bg-(--trt-primaria) ${
                              column.getIsResizing() ? "bg-(--trt-primaria)" : "bg-(--trt-borda)"
                            }`}
                          />
                        </div>
                      )}
                    </th>
                  );
                }), headerGroup.headers.map((h) => h.column), temPreenchimento && indiceGrupo === 0 ? (
                  <th key="trt-preenchimento" aria-hidden="true" rowSpan={qtdGruposCabecalho} className="p-0" />
                ) : null)}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={colunasVisiveis}
                  className="px-4 py-10 text-center text-(--trt-texto)/60"
                >
                  {globalFilter !== "" && totalBruto > 0
                    ? `Nenhum resultado para "${globalFilter}".`
                    : emptyMessage}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(row.original);
                          }
                        }
                      : undefined
                  }
                  tabIndex={onRowClick ? 0 : undefined}
                  aria-selected={temSelecao ? row.getIsSelected() : undefined}
                  className={`group/linha border-t border-(--trt-borda) transition-colors ${
                    temSelecao && row.getIsSelected() ? "bg-(--trt-primaria)/10" : ""
                  } ${
                    onRowClick
                      ? "cursor-pointer hover:bg-(--trt-fundo-cabecalho) focus:bg-(--trt-fundo-cabecalho) focus:outline-none"
                      : "hover:bg-(--trt-fundo-cabecalho)/60"
                  } ${rowClassName?.(row.original) ?? ""}`}
                >
                  {temSelecao && (
                    <td
                      style={selecaoFixa ? { position: "sticky", left: 0 } : undefined}
                      className={`px-3 py-2.5 text-center ${selecaoFixa ? `z-[2] ${fundoFixo(row.getIsSelected())}` : ""}`}
                      // A célula da caixa não dispara o onRowClick: clicar nela
                      // (ou teclar Espaço na caixa) só marca/desmarca a linha.
                      onClick={(e) => {
                        e.stopPropagation();
                        if (e.target === e.currentTarget && row.getCanSelect()) row.toggleSelected();
                      }}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <CaixaMarcacao
                        checked={row.getIsSelected()}
                        disabled={!row.getCanSelect()}
                        onChange={row.getToggleSelectedHandler()}
                        aria-label="Selecionar linha"
                      />
                    </td>
                  )}
                  {comPreenchimento(row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    const valor = cell.getValue();
                    const fixa = fixacao(cell.column);
                    return (
                      <td
                        key={cell.id}
                        style={fixa.classe ? fixa.style : undefined}
                        // `max-w-0` é o truque que faz `truncate` valer numa
                        // tabela: sem ele a célula cresce até caber o conteúdo
                        // (é o que a `table-layout: auto` faz), e um nome
                        // comprido empurrava as outras colunas para fora da
                        // tela. Com max-w-0 a largura vem do `width` do <th>,
                        // e o que sobra vira reticências.
                        className={`max-w-0 px-4 py-2.5 ${
                          meta?.wrap ? "" : "truncate whitespace-nowrap"
                        } ${ALINHAMENTO[meta?.align ?? "left"]} ${
                          fixa.classe ? `${fixa.classe} ${fundoFixo(row.getIsSelected())}` : ""
                        }`}
                        // Texto cortado precisa continuar legível de alguma
                        // forma; o title é o caminho mais barato.
                        title={
                          !meta?.wrap && typeof valor === "string" ? valor : undefined
                        }
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  }), row.getVisibleCells().map((c) => c.column), temPreenchimento ? (
                    <td key="trt-preenchimento" aria-hidden="true" className="p-0" />
                  ) : null)}
                </tr>
              ))
            )}
          </tbody>
          {rodapeTotais && (
            <tfoot className="border-t-2 border-(--trt-borda) bg-(--trt-fundo-cabecalho)/50">
              <tr>
                <td colSpan={colunasVisiveis} className="px-4 py-2.5 text-right text-sm">
                  {rodapeTotais}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* ── Rodapé: paginação ── */}
      <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-(--trt-borda) px-4 py-2.5 text-sm text-(--trt-texto)/70">
        {qtdSelecionadas > 0 && (
          <div className="mr-auto flex items-center gap-2" aria-live="polite">
            <span className="font-medium whitespace-nowrap text-(--trt-primaria)">
              {qtdSelecionadas === 1 ? "1 selecionada" : `${qtdSelecionadas} selecionadas`}
            </span>
            <button
              type="button"
              onClick={() => table.resetRowSelection(true)}
              className="rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria)"
            >
              Limpar seleção
            </button>
          </div>
        )}
        <label className="flex items-center gap-2">
          <span className="whitespace-nowrap">Linhas por página</span>
          <select
            value={pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="rounded-md border border-(--trt-borda) bg-(--trt-fundo) px-2 py-1 text-sm text-(--trt-texto) focus:border-(--trt-primaria) focus:ring-1 focus:ring-(--trt-primaria) focus:outline-none"
          >
            {pageSizeOptions.map((opcao) => (
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>
        </label>

        <span className="whitespace-nowrap tabular-nums">
          {primeira}–{ultima} de {totalFiltrado}
          {totalFiltrado !== totalBruto && ` (filtrado de ${totalBruto})`}
        </span>

        <div className="flex items-center gap-1">
          <BotaoPagina
            label="Primeira página"
            onClick={() => table.firstPage()}
            disabled={!table.getCanPreviousPage()}
            icon={<IconePrimeira className="size-4" />}
          />
          <BotaoPagina
            label="Página anterior"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            icon={<IconeAnterior className="size-4" />}
          />
          <BotaoPagina
            label="Próxima página"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            icon={<IconeProxima className="size-4" />}
          />
          <BotaoPagina
            label="Última página"
            onClick={() => table.lastPage()}
            disabled={!table.getCanNextPage()}
            icon={<IconeUltima className="size-4" />}
          />
        </div>
      </div>
    </div>
  );
}

function BotaoPagina({
  label,
  onClick,
  disabled,
  icon,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-md p-1.5 text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto) disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
    >
      {icon}
    </button>
  );
}

/**
 * Menu de colunas: mostrar/ocultar e, com `fixar`, fixar à esquerda/direita.
 * Coluna com `meta.visibleInShowHideMenu: false` não aparece.
 */
function MenuColunas<TData extends RowData>({
  table,
  ocultar,
  fixar,
  onRestaurarOrdem,
  onRestaurarFixas,
}: {
  table: TabelaTanstack<TData>;
  ocultar: boolean;
  fixar: boolean;
  /** Só vem quando a reordenação está ligada e a ordem foi mudada. */
  onRestaurarOrdem?: () => void;
  /** Só vem quando a fixação está ligada e difere da inicial. */
  onRestaurarFixas?: () => void;
}) {
  const [aberto, setAberto] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!aberto) return;

    function aoClicarFora(evento: MouseEvent) {
      if (!containerRef.current?.contains(evento.target as Node)) {
        setAberto(false);
      }
    }
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") setAberto(false);
    }

    document.addEventListener("mousedown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  const colunas = table
    .getAllLeafColumns()
    .filter((c) => c.columnDef.meta?.visibleInShowHideMenu !== false)
    .filter((c) => (ocultar && c.getCanHide()) || (fixar && c.getCanPin()));
  // "Mostrar/Ocultar todas" só mexem nas colunas do menu: uma coluna fora
  // dele (ex.: ações) não pode sumir sem o usuário ter como trazê-la de volta.
  const mostrarTodas = (visivel: boolean) =>
    table.setColumnVisibility((v) => ({
      ...v,
      ...Object.fromEntries(colunas.filter((c) => c.getCanHide()).map((c) => [c.id, visivel])),
    }));
  if (colunas.length === 0) return null;

  const ocultas = ocultar ? colunas.filter((c) => !c.getIsVisible()).length : 0;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 rounded-md border border-(--trt-borda) bg-(--trt-fundo) px-3 py-2 text-sm font-medium text-(--trt-texto) transition-colors hover:bg-(--trt-fundo-cabecalho) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria)"
      >
        <IconeColunas className="size-4" />
        Colunas
        {ocultas > 0 && (
          <span className="rounded-full bg-(--trt-primaria)/15 px-1.5 text-xs font-semibold text-(--trt-primaria)">
            {ocultas}
          </span>
        )}
      </button>

      {aberto && (
        <div
          role="menu"
          className={`absolute right-0 z-20 mt-2 rounded-xl border border-(--trt-borda) bg-(--trt-fundo) p-2 shadow-lg ${
            fixar ? "w-72" : "w-60"
          }`}
        >
          {ocultar && (
            <div className="flex gap-1 border-b border-(--trt-borda) pb-2">
              <button
                type="button"
                onClick={() => mostrarTodas(true)}
                className="flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)"
              >
                Mostrar todas
              </button>
              <button
                type="button"
                onClick={() => mostrarTodas(false)}
                className="flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho)"
              >
                Ocultar todas
              </button>
            </div>
          )}

          <ul className="mt-1 max-h-72 overflow-y-auto">
            {colunas.map((coluna) => {
              const rotulo = rotuloDaColuna(coluna);
              const lado = coluna.getIsPinned();
              return (
                <li key={coluna.id} className="flex items-center gap-1">
                  {ocultar && coluna.getCanHide() ? (
                    <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-(--trt-fundo-cabecalho)">
                      <input
                        type="checkbox"
                        checked={coluna.getIsVisible()}
                        onChange={coluna.getToggleVisibilityHandler()}
                        className="size-4 accent-(--trt-primaria)"
                      />
                      <span className="truncate">{rotulo}</span>
                    </label>
                  ) : (
                    <span className="min-w-0 flex-1 truncate px-2 py-1.5 text-sm">{rotulo}</span>
                  )}
                  {fixar && coluna.getCanPin() && (
                    <>
                      <BotaoFixar
                        ativo={lado === "left"}
                        rotulo={lado === "left" ? `Soltar a coluna ${rotulo}` : `Fixar a coluna ${rotulo} à esquerda`}
                        onClick={() => coluna.pin(lado === "left" ? false : "left")}
                        icone={<IconeFixarEsquerda className="size-3.5" />}
                      />
                      <BotaoFixar
                        ativo={lado === "right"}
                        rotulo={lado === "right" ? `Soltar a coluna ${rotulo}` : `Fixar a coluna ${rotulo} à direita`}
                        onClick={() => coluna.pin(lado === "right" ? false : "right")}
                        icone={<IconeFixarDireita className="size-3.5" />}
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          {(onRestaurarOrdem || onRestaurarFixas) && (
            <div className="mt-1 flex flex-col gap-0.5 border-t border-(--trt-borda) pt-2">
              {onRestaurarOrdem && (
                <button
                  type="button"
                  onClick={onRestaurarOrdem}
                  className="w-full rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)"
                >
                  Restaurar ordem das colunas
                </button>
              )}
              {onRestaurarFixas && (
                <button
                  type="button"
                  onClick={onRestaurarFixas}
                  className="w-full rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)"
                >
                  Restaurar colunas fixas
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Botão de fixar/soltar no menu de colunas (aceso quando a coluna está fixa daquele lado). */
function BotaoFixar({
  ativo,
  rotulo,
  onClick,
  icone,
}: {
  ativo: boolean;
  rotulo: string;
  onClick: () => void;
  icone: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      aria-label={rotulo}
      title={rotulo}
      className={`shrink-0 rounded-md p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) ${
        ativo
          ? "bg-(--trt-primaria)/15 text-(--trt-primaria)"
          : "text-(--trt-texto)/40 hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto)"
      }`}
    >
      {icone}
    </button>
  );
}
