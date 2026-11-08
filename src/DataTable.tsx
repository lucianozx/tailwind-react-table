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
  type Row,
  type RowData,
  type SortingState,
  type Table as TabelaTanstack,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  IconeAnterior,
  IconeBusca,
  IconeColunas,
  IconeFechar,
  IconePrimeira,
  IconeProxima,
  IconeSetaBaixo,
  IconeSetaCima,
  IconeSetasCimaBaixo,
  IconeUltima,
} from "./icones";
import { variaveisDeCor, type CoresTabela } from "./cores";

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
 *   - menu de mostrar/ocultar colunas.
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
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>(initialSorting);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    initialColumnVisibility,
  );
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
    state: { sorting, globalFilter, columnVisibility, pagination },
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
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableGlobalFilter,
    enableHiding: enableColumnVisibility,
    enableMultiSort: true,
  });

  const totalFiltrado = table.getFilteredRowModel().rows.length;
  const totalBruto = data.length;
  const primeira = totalFiltrado === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const ultima = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalFiltrado);
  const colunasVisiveis = table.getVisibleLeafColumns().length;
  // Com coluna elástica: layout fixo (larguras exatas) e largura mínima da
  // tabela = soma dos `size` — abaixo disso, rola na horizontal.
  const temElastica = table.getVisibleLeafColumns().some((c) => c.columnDef.meta?.elastica);
  const larguraMinima = temElastica
    ? table.getVisibleLeafColumns().reduce((soma, c) => soma + (c.columnDef.size ?? 150), 0)
    : undefined;
  const multiOrdenacao = sorting.length > 1;

  return (
    <div
      style={variaveisDeCor(cores)}
      className={`overflow-hidden rounded-2xl border border-(--trt-borda) bg-(--trt-fundo) text-(--trt-texto) shadow-sm ${className}`}
    >
      {/* ── Barra superior: busca global + menu de colunas ── */}
      {(enableGlobalFilter || enableColumnVisibility || toolbarActions || filtros) && (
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
            {enableColumnVisibility && <MenuColunas table={table} />}
          </div>
        </div>
      )}

      {/* ── Tabela ── */}
      <div className="overflow-x-auto">
        <table
          className={`w-full border-collapse text-sm ${temElastica ? "table-fixed" : ""}`}
          style={larguraMinima ? { minWidth: larguraMinima } : undefined}
        >
          <thead className="bg-(--trt-fundo-cabecalho)">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const { column } = header;
                  const align = column.columnDef.meta?.align ?? "left";
                  const ordenacao = column.getIsSorted();
                  // A elástica fica sem largura: o layout fixo dá a ela a sobra.
                  const largura = column.columnDef.meta?.elastica ? undefined : column.columnDef.size;

                  return (
                    <th
                      key={header.id}
                      scope="col"
                      style={largura ? { width: largura } : undefined}
                      aria-sort={
                        ordenacao === "asc"
                          ? "ascending"
                          : ordenacao === "desc"
                            ? "descending"
                            : undefined
                      }
                      className={`px-4 py-2.5 font-semibold whitespace-nowrap text-(--trt-texto) ${ALINHAMENTO[align]}`}
                    >
                      {header.isPlaceholder ? null : column.getCanSort() ? (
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
                      )}
                    </th>
                  );
                })}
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
                  className={`border-t border-(--trt-borda) transition-colors ${
                    onRowClick
                      ? "cursor-pointer hover:bg-(--trt-fundo-cabecalho) focus:bg-(--trt-fundo-cabecalho) focus:outline-none"
                      : "hover:bg-(--trt-fundo-cabecalho)/60"
                  } ${rowClassName?.(row.original) ?? ""}`}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    const valor = cell.getValue();
                    return (
                      <td
                        key={cell.id}
                        // `max-w-0` é o truque que faz `truncate` valer numa
                        // tabela: sem ele a célula cresce até caber o conteúdo
                        // (é o que a `table-layout: auto` faz), e um nome
                        // comprido empurrava as outras colunas para fora da
                        // tela. Com max-w-0 a largura vem do `width` do <th>,
                        // e o que sobra vira reticências.
                        className={`max-w-0 px-4 py-2.5 ${
                          meta?.wrap ? "" : "truncate whitespace-nowrap"
                        } ${ALINHAMENTO[meta?.align ?? "left"]}`}
                        // Texto cortado precisa continuar legível de alguma
                        // forma; o title é o caminho mais barato.
                        title={
                          !meta?.wrap && typeof valor === "string" ? valor : undefined
                        }
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
          {rodapeTotais && (
            <tfoot className="border-t-2 border-(--trt-borda) bg-(--trt-fundo-cabecalho)/50">
              <tr>
                <td colSpan={table.getVisibleLeafColumns().length} className="px-4 py-2.5 text-right text-sm">
                  {rodapeTotais}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* ── Rodapé: paginação ── */}
      <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-(--trt-borda) px-4 py-2.5 text-sm text-(--trt-texto)/70">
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

/** Menu de mostrar/ocultar colunas. */
function MenuColunas<TData extends RowData>({
  table,
}: {
  table: TabelaTanstack<TData>;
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

  const colunas = table.getAllLeafColumns().filter((c) => c.getCanHide());
  if (colunas.length === 0) return null;

  const ocultas = colunas.filter((c) => !c.getIsVisible()).length;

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
          className="absolute right-0 z-20 mt-2 w-60 rounded-xl border border-(--trt-borda) bg-(--trt-fundo) p-2 shadow-lg"
        >
          <div className="flex gap-1 border-b border-(--trt-borda) pb-2">
            <button
              type="button"
              onClick={() => table.toggleAllColumnsVisible(true)}
              className="flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)"
            >
              Mostrar todas
            </button>
            <button
              type="button"
              onClick={() => table.toggleAllColumnsVisible(false)}
              className="flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho)"
            >
              Ocultar todas
            </button>
          </div>

          <ul className="mt-1 max-h-72 overflow-y-auto">
            {colunas.map((coluna) => (
              <li key={coluna.id}>
                <label className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-(--trt-fundo-cabecalho)">
                  <input
                    type="checkbox"
                    checked={coluna.getIsVisible()}
                    onChange={coluna.getToggleVisibilityHandler()}
                    className="size-4 accent-(--trt-primaria)"
                  />
                  <span className="truncate">{rotuloDaColuna(coluna)}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
