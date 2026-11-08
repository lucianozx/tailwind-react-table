"use client";
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  CORES_PADRAO: () => CORES_PADRAO,
  DataTable: () => DataTable
});
module.exports = __toCommonJS(index_exports);

// src/DataTable.tsx
var React = __toESM(require("react"), 1);
var import_react_table = require("@tanstack/react-table");

// src/icones.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function Icone({ children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      ...props,
      children
    }
  );
}
var IconeBusca = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m21 21-4.3-4.3" })
] });
var IconeFechar = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 6 12 12" })
] });
var IconeSetaCima = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icone, { ...p, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m18 15-6-6-6 6" }) });
var IconeSetaBaixo = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icone, { ...p, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9 6 6 6-6" }) });
var IconeSetasCimaBaixo = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7 15 5 5 5-5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7 9 5-5 5 5" })
] });
var IconeAnterior = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icone, { ...p, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15 18-6-6 6-6" }) });
var IconeProxima = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icone, { ...p, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m9 18 6-6-6-6" }) });
var IconePrimeira = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m11 17-5-5 5-5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m18 17-5-5 5-5" })
] });
var IconeUltima = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 17 5-5-5-5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m13 17 5-5-5-5" })
] });
var IconeColunas = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 3v18" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 3v18" })
] });

// src/cores.ts
var CORES_PADRAO = {
  primaria: "#123F36",
  fundo: "#FFFFFF",
  fundoCabecalho: "#EEF4F2",
  borda: "#D5E1DD",
  texto: "#1A2C28"
};
function variaveisDeCor(cores) {
  const c = { ...CORES_PADRAO, ...cores };
  return {
    "--trt-primaria": c.primaria,
    "--trt-fundo": c.fundo,
    "--trt-fundo-cabecalho": c.fundoCabecalho,
    "--trt-borda": c.borda,
    "--trt-texto": c.texto
  };
}

// src/DataTable.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function normalizar(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function filtroGlobal(row, columnId, filterValue) {
  const busca = normalizar(String(filterValue ?? "").trim());
  if (!busca) return true;
  const coluna = row.getAllCells().find((cell) => cell.column.id === columnId)?.column;
  const meta = coluna?.columnDef.meta;
  const valor = row.getValue(columnId);
  const texto = meta?.filterText ? meta.filterText(row.original, valor) : String(valor ?? "");
  return normalizar(texto).includes(busca);
}
function rotuloDaColuna(coluna) {
  const { meta, header } = coluna.columnDef;
  if (meta?.label) return meta.label;
  if (typeof header === "string") return header;
  return coluna.id;
}
var CLASSE_BUSCA = "block w-full rounded-md border border-(--trt-borda) bg-(--trt-fundo) py-2 pr-9 pl-9 text-sm text-(--trt-texto) placeholder:text-(--trt-texto)/40 focus:border-(--trt-primaria) focus:ring-1 focus:ring-(--trt-primaria) focus:outline-none";
var ALINHAMENTO = {
  left: "text-left",
  center: "text-center",
  right: "text-right"
};
function DataTable({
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
  className = ""
}) {
  const [sorting, setSorting] = React.useState(initialSorting);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [columnVisibility, setColumnVisibility] = React.useState(
    initialColumnVisibility
  );
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: initialPageSize
  });
  const table = (0, import_react_table.useReactTable)({
    data,
    columns,
    state: { sorting, globalFilter, columnVisibility, pagination },
    getRowId: getRowId ? (row) => getRowId(row) : void 0,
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
      setGlobalFilter(updater);
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: (0, import_react_table.getCoreRowModel)(),
    getFilteredRowModel: (0, import_react_table.getFilteredRowModel)(),
    getSortedRowModel: (0, import_react_table.getSortedRowModel)(),
    getPaginationRowModel: (0, import_react_table.getPaginationRowModel)(),
    enableGlobalFilter,
    enableHiding: enableColumnVisibility,
    enableMultiSort: true
  });
  const totalFiltrado = table.getFilteredRowModel().rows.length;
  const totalBruto = data.length;
  const primeira = totalFiltrado === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const ultima = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalFiltrado);
  const colunasVisiveis = table.getVisibleLeafColumns().length;
  const temElastica = table.getVisibleLeafColumns().some((c) => c.columnDef.meta?.elastica);
  const larguraMinima = temElastica ? table.getVisibleLeafColumns().reduce((soma, c) => soma + (c.columnDef.size ?? 150), 0) : void 0;
  const multiOrdenacao = sorting.length > 1;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      style: variaveisDeCor(cores),
      className: `overflow-hidden rounded-2xl border border-(--trt-borda) bg-(--trt-fundo) text-(--trt-texto) shadow-sm ${className}`,
      children: [
        (enableGlobalFilter || enableColumnVisibility || toolbarActions || filtros) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-(--trt-borda) px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-2", children: [
            enableGlobalFilter ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative min-w-0 flex-1 sm:max-w-xs", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                IconeBusca,
                {
                  "aria-hidden": true,
                  className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-(--trt-texto)/50"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  type: "search",
                  value: globalFilter,
                  onChange: (e) => table.setGlobalFilter(e.target.value),
                  placeholder: searchPlaceholder,
                  "aria-label": "Buscar em todas as colunas",
                  className: CLASSE_BUSCA
                }
              ),
              globalFilter !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => table.setGlobalFilter(""),
                  "aria-label": "Limpar busca",
                  className: "absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-(--trt-texto)/60 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto)",
                  children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeFechar, { className: "size-4" })
                }
              )
            ] }) : null,
            filtros
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2", children: [
            toolbarActions,
            enableColumnVisibility && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MenuColunas, { table })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "table",
          {
            className: `w-full border-collapse text-sm ${temElastica ? "table-fixed" : ""}`,
            style: larguraMinima ? { minWidth: larguraMinima } : void 0,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { className: "bg-(--trt-fundo-cabecalho)", children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: headerGroup.headers.map((header) => {
                const { column } = header;
                const align = column.columnDef.meta?.align ?? "left";
                const ordenacao = column.getIsSorted();
                const largura = column.columnDef.meta?.elastica ? void 0 : column.columnDef.size;
                return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "th",
                  {
                    scope: "col",
                    style: largura ? { width: largura } : void 0,
                    "aria-sort": ordenacao === "asc" ? "ascending" : ordenacao === "desc" ? "descending" : void 0,
                    className: `px-4 py-2.5 font-semibold whitespace-nowrap text-(--trt-texto) ${ALINHAMENTO[align]}`,
                    children: header.isPlaceholder ? null : column.getCanSort() ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: column.getToggleSortingHandler(),
                        title: "Ordenar (Shift+clique para somar colunas)",
                        className: `inline-flex items-center gap-1.5 rounded-md py-0.5 transition-colors hover:text-(--trt-primaria) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) ${align === "right" ? "flex-row-reverse" : align === "center" ? "mx-auto" : ""}`,
                        children: [
                          (0, import_react_table.flexRender)(column.columnDef.header, header.getContext()),
                          ordenacao === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeSetaCima, { className: "size-3.5 text-(--trt-primaria)" }) : ordenacao === "desc" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeSetaBaixo, { className: "size-3.5 text-(--trt-primaria)" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeSetasCimaBaixo, { className: "size-3.5 text-(--trt-texto)/40" }),
                          multiOrdenacao && ordenacao && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rounded-full bg-(--trt-primaria)/15 px-1.5 text-[10px] leading-4 font-semibold text-(--trt-primaria)", children: column.getSortIndex() + 1 })
                        ]
                      }
                    ) : (0, import_react_table.flexRender)(column.columnDef.header, header.getContext())
                  },
                  header.id
                );
              }) }, headerGroup.id)) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: table.getRowModel().rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "td",
                {
                  colSpan: colunasVisiveis,
                  className: "px-4 py-10 text-center text-(--trt-texto)/60",
                  children: globalFilter !== "" && totalBruto > 0 ? `Nenhum resultado para "${globalFilter}".` : emptyMessage
                }
              ) }) : table.getRowModel().rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "tr",
                {
                  onClick: onRowClick ? () => onRowClick(row.original) : void 0,
                  onKeyDown: onRowClick ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onRowClick(row.original);
                    }
                  } : void 0,
                  tabIndex: onRowClick ? 0 : void 0,
                  className: `border-t border-(--trt-borda) transition-colors ${onRowClick ? "cursor-pointer hover:bg-(--trt-fundo-cabecalho) focus:bg-(--trt-fundo-cabecalho) focus:outline-none" : "hover:bg-(--trt-fundo-cabecalho)/60"} ${rowClassName?.(row.original) ?? ""}`,
                  children: row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    const valor = cell.getValue();
                    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "td",
                      {
                        className: `max-w-0 px-4 py-2.5 ${meta?.wrap ? "" : "truncate whitespace-nowrap"} ${ALINHAMENTO[meta?.align ?? "left"]}`,
                        title: !meta?.wrap && typeof valor === "string" ? valor : void 0,
                        children: (0, import_react_table.flexRender)(cell.column.columnDef.cell, cell.getContext())
                      },
                      cell.id
                    );
                  })
                },
                row.id
              )) }),
              rodapeTotais && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tfoot", { className: "border-t-2 border-(--trt-borda) bg-(--trt-fundo-cabecalho)/50", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { colSpan: table.getVisibleLeafColumns().length, className: "px-4 py-2.5 text-right text-sm", children: rodapeTotais }) }) })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-(--trt-borda) px-4 py-2.5 text-sm text-(--trt-texto)/70", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "whitespace-nowrap", children: "Linhas por p\xE1gina" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "select",
              {
                value: pagination.pageSize,
                onChange: (e) => table.setPageSize(Number(e.target.value)),
                className: "rounded-md border border-(--trt-borda) bg-(--trt-fundo) px-2 py-1 text-sm text-(--trt-texto) focus:border-(--trt-primaria) focus:ring-1 focus:ring-(--trt-primaria) focus:outline-none",
                children: pageSizeOptions.map((opcao) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: opcao, children: opcao }, opcao))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "whitespace-nowrap tabular-nums", children: [
            primeira,
            "\u2013",
            ultima,
            " de ",
            totalFiltrado,
            totalFiltrado !== totalBruto && ` (filtrado de ${totalBruto})`
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              BotaoPagina,
              {
                label: "Primeira p\xE1gina",
                onClick: () => table.firstPage(),
                disabled: !table.getCanPreviousPage(),
                icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconePrimeira, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              BotaoPagina,
              {
                label: "P\xE1gina anterior",
                onClick: () => table.previousPage(),
                disabled: !table.getCanPreviousPage(),
                icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeAnterior, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              BotaoPagina,
              {
                label: "Pr\xF3xima p\xE1gina",
                onClick: () => table.nextPage(),
                disabled: !table.getCanNextPage(),
                icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeProxima, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              BotaoPagina,
              {
                label: "\xDAltima p\xE1gina",
                onClick: () => table.lastPage(),
                disabled: !table.getCanNextPage(),
                icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeUltima, { className: "size-4" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function BotaoPagina({
  label,
  onClick,
  disabled,
  icon
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "button",
    {
      type: "button",
      onClick,
      disabled,
      "aria-label": label,
      title: label,
      className: "rounded-md p-1.5 text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto) disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
      children: icon
    }
  );
}
function MenuColunas({
  table
}) {
  const [aberto, setAberto] = React.useState(false);
  const containerRef = React.useRef(null);
  React.useEffect(() => {
    if (!aberto) return;
    function aoClicarFora(evento) {
      if (!containerRef.current?.contains(evento.target)) {
        setAberto(false);
      }
    }
    function aoTeclar(evento) {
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: containerRef, className: "relative", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        onClick: () => setAberto((v) => !v),
        "aria-expanded": aberto,
        "aria-haspopup": "menu",
        className: "inline-flex items-center gap-2 rounded-md border border-(--trt-borda) bg-(--trt-fundo) px-3 py-2 text-sm font-medium text-(--trt-texto) transition-colors hover:bg-(--trt-fundo-cabecalho) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria)",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeColunas, { className: "size-4" }),
          "Colunas",
          ocultas > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rounded-full bg-(--trt-primaria)/15 px-1.5 text-xs font-semibold text-(--trt-primaria)", children: ocultas })
        ]
      }
    ),
    aberto && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "div",
      {
        role: "menu",
        className: "absolute right-0 z-20 mt-2 w-60 rounded-xl border border-(--trt-borda) bg-(--trt-fundo) p-2 shadow-lg",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-1 border-b border-(--trt-borda) pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: () => table.toggleAllColumnsVisible(true),
                className: "flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Mostrar todas"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: () => table.toggleAllColumnsVisible(false),
                className: "flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Ocultar todas"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "mt-1 max-h-72 overflow-y-auto", children: colunas.map((coluna) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-(--trt-fundo-cabecalho)", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "checkbox",
                checked: coluna.getIsVisible(),
                onChange: coluna.getToggleVisibilityHandler(),
                className: "size-4 accent-(--trt-primaria)"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "truncate", children: rotuloDaColuna(coluna) })
          ] }) }, coluna.id)) })
        ]
      }
    )
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CORES_PADRAO,
  DataTable
});
//# sourceMappingURL=index.cjs.map