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
var React2 = __toESM(require("react"), 1);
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
var IconeArrastar = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "12", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "5", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "19", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "12", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "5", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "19", r: "1" })
] });
var IconeFixarEsquerda = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 19V5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m13 6-6 6 6 6" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 12h14" })
] });
var IconeFixarDireita = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17 12H3" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m11 18 6-6-6-6" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 5v14" })
] });
var IconeReticencias = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icone, { ...p, children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "19", cy: "12", r: "1" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "5", cy: "12", r: "1" })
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

// src/layout.ts
var LARGURA_TETO = 4e3;
var ehObjeto = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var temChave = (obj, chave) => Object.prototype.hasOwnProperty.call(obj, chave);
function colunasFolha(columns, larguraMinimaPadrao) {
  const saida = [];
  const percorrer = (lista) => {
    for (const def of lista) {
      const filhas = def.columns;
      if (filhas?.length) {
        percorrer(filhas);
        continue;
      }
      const accessorKey = def.accessorKey;
      const id = def.id ?? (typeof accessorKey === "string" ? accessorKey.replace(/\./g, "_") : void 0) ?? (typeof def.header === "string" ? def.header : void 0);
      if (!id) continue;
      const minima = def.minSize ?? larguraMinimaPadrao;
      const foraDoMenu = def.meta?.visibleInShowHideMenu === false;
      saida.push({
        id,
        podeOrdenar: def.enableSorting !== false,
        podeOcultar: def.enableHiding !== false && !foraDoMenu,
        podeFixar: def.enablePinning !== false,
        foraDoMenu,
        larguraMinima: minima,
        larguraMaxima: Math.max(minima, Math.min(def.maxSize ?? LARGURA_TETO, LARGURA_TETO))
      });
    }
  };
  percorrer(columns);
  return saida;
}
function mesclarOrdem(salva, padrao) {
  const existentes = new Set(padrao);
  const resultado = [...new Set(salva.filter((id) => existentes.has(id)))];
  if (resultado.length === 0) return [];
  padrao.forEach((id, i) => {
    if (resultado.includes(id)) return;
    const anterior = padrao[i - 1];
    const posicao = anterior === void 0 ? 0 : resultado.indexOf(anterior) + 1;
    resultado.splice(posicao, 0, id);
  });
  return resultado;
}
function limparFixas(bruto, colunas) {
  const podem = new Set(colunas.filter((c) => c.podeFixar).map((c) => c.id));
  const usados = /* @__PURE__ */ new Set();
  const lado = (lista) => {
    if (!Array.isArray(lista)) return [];
    const saida = [];
    for (const id of lista) {
      if (typeof id !== "string" || !podem.has(id) || usados.has(id)) continue;
      usados.add(id);
      saida.push(id);
    }
    return saida;
  };
  if (!ehObjeto(bruto)) return { left: [], right: [] };
  const left = lado(bruto.left);
  const right = lado(bruto.right);
  return { left, right };
}
function estadoDoLayout(bruto, colunas, padrao, permitido) {
  if (!ehObjeto(bruto)) return padrao;
  const porId = new Map(colunas.map((c) => [c.id, c]));
  let sorting = padrao.sorting;
  if (Array.isArray(bruto.ordenacao)) {
    const vistos = /* @__PURE__ */ new Set();
    const validos = [];
    for (const item of bruto.ordenacao) {
      if (!ehObjeto(item) || typeof item.id !== "string") continue;
      if (!porId.get(item.id)?.podeOrdenar || vistos.has(item.id)) continue;
      vistos.add(item.id);
      validos.push({ id: item.id, desc: item.desc === true });
    }
    sorting = validos.length > 0 || bruto.ordenacao.length === 0 ? validos : padrao.sorting;
  }
  let columnOrder = padrao.columnOrder;
  if (permitido.reordenar && Array.isArray(bruto.ordemColunas)) {
    const ids = bruto.ordemColunas.filter((v) => typeof v === "string");
    columnOrder = mesclarOrdem(
      ids,
      colunas.map((c) => c.id)
    );
  }
  const columnSizing = { ...padrao.columnSizing };
  if (permitido.redimensionar && ehObjeto(bruto.larguras)) {
    for (const c of colunas) {
      if (!temChave(bruto.larguras, c.id)) continue;
      const valor = bruto.larguras[c.id];
      if (typeof valor !== "number" || !Number.isFinite(valor)) continue;
      columnSizing[c.id] = Math.round(Math.min(c.larguraMaxima, Math.max(c.larguraMinima, valor)));
    }
  }
  const columnVisibility = { ...padrao.columnVisibility };
  if (permitido.ocultar && ehObjeto(bruto.colunasVisiveis)) {
    for (const c of colunas) {
      if (!c.podeOcultar || !temChave(bruto.colunasVisiveis, c.id)) continue;
      const valor = bruto.colunasVisiveis[c.id];
      if (typeof valor === "boolean") columnVisibility[c.id] = valor;
    }
  }
  let columnPinning = padrao.columnPinning;
  if (permitido.fixar && ehObjeto(bruto.colunasFixas)) {
    const salvas = limparFixas(bruto.colunasFixas, colunas);
    const fora = new Set(colunas.filter((c) => c.foraDoMenu).map((c) => c.id));
    const doCodigo = (lista) => (lista ?? []).filter((id) => fora.has(id));
    const doUsuario = (lista) => (lista ?? []).filter((id) => !fora.has(id));
    columnPinning = {
      left: [...doCodigo(padrao.columnPinning.left), ...doUsuario(salvas.left)],
      right: [...doUsuario(salvas.right), ...doCodigo(padrao.columnPinning.right)]
    };
  }
  return { sorting, columnOrder, columnSizing, columnVisibility, columnPinning };
}
function layoutDoEstado(e, padrao) {
  const larguras = {};
  for (const id of Object.keys(e.columnSizing).sort()) {
    const valor = e.columnSizing[id];
    if (typeof valor === "number") larguras[id] = Math.round(valor);
  }
  const colunasVisiveis = {};
  for (const id of Object.keys(e.columnVisibility).sort()) {
    const visivel = e.columnVisibility[id] !== false;
    const visivelPadrao = padrao.visibilidade[id] !== false;
    if (visivel !== visivelPadrao) colunasVisiveis[id] = visivel;
  }
  const ordem = e.columnOrder.filter((id) => padrao.ids.includes(id));
  const ordemPadrao = padrao.ids.slice(0, ordem.length);
  const ehPadrao = ordem.every((id, i) => id === ordemPadrao[i]);
  const layout = {
    versao: 1,
    ordenacao: e.sorting.map(({ id, desc }) => ({ id, desc })),
    ordemColunas: ehPadrao ? [] : ordem,
    larguras,
    colunasVisiveis
  };
  const fixas = { left: [...e.columnPinning.left ?? []], right: [...e.columnPinning.right ?? []] };
  const fixasPadrao = { left: padrao.fixas.left ?? [], right: padrao.fixas.right ?? [] };
  if (serializar(fixas) !== serializar(fixasPadrao)) layout.colunasFixas = fixas;
  return layout;
}
function serializar(valor) {
  try {
    return JSON.stringify(valor) ?? null;
  } catch {
    return null;
  }
}

// src/useLayoutSalvo.ts
var React = __toESM(require("react"), 1);
function chamarComSeguranca(chamar, oQue) {
  const avisarErro = (erro) => console.error(`[DataTable] Falha ao ${oQue} o layout da tabela:`, erro);
  try {
    const resultado = chamar();
    if (resultado && typeof resultado.then === "function") {
      resultado.then(void 0, avisarErro);
    }
  } catch (erro) {
    avisarErro(erro);
  }
}
function useLayoutSalvo({
  estado,
  aplicarEstado,
  layoutSalvo,
  calcular,
  estadoPadrao,
  padrao,
  onLayoutChange,
  atrasoMs
}) {
  const layoutAtual = layoutDoEstado(estado, padrao);
  const serialAtual = serializar(layoutAtual);
  const serialPadrao = serializar(layoutDoEstado(estadoPadrao, padrao));
  const ultimoSalvoRef = React.useRef(serialAtual);
  const serialInicialRef = React.useRef(serialAtual);
  const pendenteRef = React.useRef(null);
  const jaAplicouRef = React.useRef(layoutSalvo != null);
  const callbackRef = React.useRef(onLayoutChange);
  const calcularRef = React.useRef(calcular);
  const aplicarRef = React.useRef(aplicarEstado);
  const padraoRef = React.useRef(padrao);
  React.useEffect(() => {
    padraoRef.current = padrao;
    callbackRef.current = onLayoutChange;
    calcularRef.current = calcular;
    aplicarRef.current = aplicarEstado;
  });
  function gravarPendente() {
    const layout = pendenteRef.current;
    if (!layout) return;
    pendenteRef.current = null;
    ultimoSalvoRef.current = serializar(layout);
    const callback = callbackRef.current;
    if (!callback) return;
    chamarComSeguranca(() => callback(layout, "salvar"), "salvar");
  }
  function restaurarPadrao() {
    pendenteRef.current = null;
    jaAplicouRef.current = true;
    ultimoSalvoRef.current = serialPadrao;
    aplicarRef.current(estadoPadrao);
    const callback = callbackRef.current;
    if (callback) chamarComSeguranca(() => callback(null, "delete"), "apagar");
  }
  React.useEffect(() => {
    if (jaAplicouRef.current || layoutSalvo == null) return;
    jaAplicouRef.current = true;
    const usuarioMexeu = pendenteRef.current !== null || ultimoSalvoRef.current !== serialInicialRef.current;
    if (usuarioMexeu) return;
    const novo = calcularRef.current(layoutSalvo);
    ultimoSalvoRef.current = serializar(layoutDoEstado(novo, padraoRef.current));
    aplicarRef.current(novo);
  }, [layoutSalvo]);
  React.useEffect(() => {
    if (!onLayoutChange || serialAtual === null) return;
    if (serialAtual === ultimoSalvoRef.current) {
      pendenteRef.current = null;
      return;
    }
    pendenteRef.current = layoutAtual;
    const timer = window.setTimeout(gravarPendente, atrasoMs);
    return () => window.clearTimeout(timer);
  }, [serialAtual, atrasoMs, onLayoutChange !== void 0]);
  React.useEffect(() => {
    window.addEventListener("pagehide", gravarPendente);
    return () => {
      window.removeEventListener("pagehide", gravarPendente);
      gravarPendente();
    };
  }, []);
  return { restaurarPadrao, estaNoPadrao: serialAtual === serialPadrao };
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
var SOMBRA_FIXA_ESQUERDA = "shadow-[inset_-1px_0_0_var(--trt-borda)]";
var SOMBRA_FIXA_DIREITA = "shadow-[inset_1px_0_0_var(--trt-borda)]";
var FUNDO_FIXO_SELECIONADO = "bg-[color-mix(in_oklab,var(--trt-primaria)_10%,var(--trt-fundo))]";
var FUNDO_FIXO_HOVER = "group-hover/linha:bg-[color-mix(in_oklab,var(--trt-fundo-cabecalho)_60%,var(--trt-fundo))]";
var FUNDO_FIXO_HOVER_CLICAVEL = "group-hover/linha:bg-(--trt-fundo-cabecalho) group-focus/linha:bg-(--trt-fundo-cabecalho)";
var LARGURA_SELECAO = 44;
var LARGURA_MINIMA_COLUNA = 60;
var PASSO_TECLADO = 10;
function moverNaOrdem(ordem, origem, destino) {
  const de = ordem.indexOf(origem);
  const para = ordem.indexOf(destino);
  if (de < 0 || para < 0 || de === para) return ordem;
  const nova = [...ordem];
  nova.splice(de, 1);
  nova.splice(para, 0, origem);
  return nova;
}
function CaixaMarcacao({
  indeterminada = false,
  ...props
}) {
  const ref = React2.useRef(null);
  React2.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminada;
  }, [indeterminada]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "input",
    {
      ref,
      type: "checkbox",
      className: "size-4 cursor-pointer align-middle accent-(--trt-primaria) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) disabled:cursor-not-allowed disabled:opacity-40",
      ...props
    }
  );
}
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
  className = "",
  enableRowSelection = false,
  onSelecaoChange,
  enableColumnResizing = false,
  enableColumnOrdering = false,
  layoutSalvo,
  onLayoutChange,
  atrasoLayoutMs = 3e3,
  enableColumnPinning = false,
  initialState,
  enableLastColumnElastic: lastColumnElasticProp,
  ultimaColunaElastica
}) {
  const infoColunas = colunasFolha(columns, LARGURA_MINIMA_COLUNA);
  const fixasPadrao = limparFixas(initialState?.columnPinning, infoColunas);
  const calcularLayout = (bruto) => estadoDoLayout(
    bruto,
    infoColunas,
    {
      sorting: initialSorting,
      columnOrder: [],
      columnSizing: {},
      columnVisibility: initialColumnVisibility,
      columnPinning: fixasPadrao
    },
    {
      ocultar: enableColumnVisibility,
      reordenar: enableColumnOrdering,
      redimensionar: enableColumnResizing,
      fixar: enableColumnPinning
    }
  );
  const [estadoInicial] = React2.useState(() => calcularLayout(layoutSalvo));
  const estadoPadrao = calcularLayout(void 0);
  const [rowSelection, setRowSelection] = React2.useState({});
  const [columnSizing, setColumnSizing] = React2.useState(
    estadoInicial.columnSizing
  );
  const [columnOrder, setColumnOrder] = React2.useState(
    estadoInicial.columnOrder
  );
  const [arrastando, setArrastando] = React2.useState(null);
  const [alvoSoltura, setAlvoSoltura] = React2.useState(null);
  const raizRef = React2.useRef(null);
  const [sorting, setSorting] = React2.useState(estadoInicial.sorting);
  const [globalFilter, setGlobalFilter] = React2.useState("");
  const [columnVisibility, setColumnVisibility] = React2.useState(
    estadoInicial.columnVisibility
  );
  const [columnPinning, setColumnPinning] = React2.useState(
    estadoInicial.columnPinning
  );
  const idDica = `trt-dica-${React2.useId().replace(/:/g, "")}`;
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
      fixas: fixasPadrao
    },
    onLayoutChange,
    atrasoMs: atrasoLayoutMs
  });
  const [pagination, setPagination] = React2.useState({
    pageIndex: 0,
    pageSize: initialPageSize
  });
  const table = (0, import_react_table.useReactTable)({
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
      columnPinning
    },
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
    onRowSelectionChange: (updater) => {
      const nova = typeof updater === "function" ? updater(rowSelection) : updater;
      setRowSelection(nova);
      avisarSelecao(nova);
    },
    onColumnSizingChange: setColumnSizing,
    onColumnOrderChange: setColumnOrder,
    onColumnPinningChange: setColumnPinning,
    enableColumnPinning,
    getCoreRowModel: (0, import_react_table.getCoreRowModel)(),
    getFilteredRowModel: (0, import_react_table.getFilteredRowModel)(),
    getSortedRowModel: (0, import_react_table.getSortedRowModel)(),
    getPaginationRowModel: (0, import_react_table.getPaginationRowModel)(),
    enableGlobalFilter,
    enableHiding: enableColumnVisibility,
    enableMultiSort: true,
    enableRowSelection: typeof enableRowSelection === "function" ? (row) => enableRowSelection(row.original) : enableRowSelection,
    enableMultiRowSelection: true,
    enableColumnResizing,
    // "onChange": a coluna acompanha o mouse enquanto arrasta.
    columnResizeMode: "onChange",
    defaultColumn: enableColumnResizing ? { minSize: LARGURA_MINIMA_COLUNA } : void 0
  });
  function avisarSelecao(selecao) {
    if (!onSelecaoChange) return;
    const porId = table.getCoreRowModel().rowsById;
    const linhas = [];
    for (const [id, marcada] of Object.entries(selecao)) {
      const linha = porId[id];
      if (marcada && linha) linhas.push(linha.original);
    }
    onSelecaoChange(linhas);
  }
  function moverColuna(origem, destino, focar = false) {
    const lado = table.getColumn(origem)?.getIsPinned();
    if (lado) {
      table.setColumnPinning((p) => ({ ...p, [lado]: moverNaOrdem(p[lado] ?? [], origem, destino) }));
    } else {
      const ordemAtual = table.getAllLeafColumns().map((c) => c.id);
      table.setColumnOrder(moverNaOrdem(ordemAtual, origem, destino));
    }
    if (focar) {
      requestAnimationFrame(() => {
        raizRef.current?.querySelector(`[data-trt-mover="${CSS.escape(origem)}"]`)?.focus();
      });
    }
  }
  const totalFiltrado = table.getFilteredRowModel().rows.length;
  const totalBruto = data.length;
  const primeira = totalFiltrado === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const ultima = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalFiltrado);
  const temSelecao = enableRowSelection !== false;
  const qtdSelecionadas = temSelecao ? table.getSelectedRowModel().rows.length : 0;
  const fixasEsquerda = table.getLeftVisibleLeafColumns();
  const fixasDireita = table.getRightVisibleLeafColumns();
  const temFixas = fixasEsquerda.length > 0 || fixasDireita.length > 0;
  const centro = table.getCenterVisibleLeafColumns();
  const enableLastColumnElastic = lastColumnElasticProp ?? ultimaColunaElastica ?? false;
  const idUltimaElastica = enableLastColumnElastic ? centro[centro.length - 1]?.id : void 0;
  const ehElasticaPorPosicao = (c) => idUltimaElastica !== void 0 && c.id === idUltimaElastica;
  const ehElastica = (c) => (!!c.columnDef.meta?.elastica || ehElasticaPorPosicao(c)) && !c.getIsPinned();
  const temElastica = table.getVisibleLeafColumns().some(ehElastica);
  const larguraExata = enableColumnResizing || temFixas;
  const temPreenchimento = larguraExata && !temElastica;
  const ehFixa = (c) => !!c.getIsPinned();
  const larguraDoCodigo = (c) => c.columnDef.size ?? 150;
  const larguraDaColuna = (c) => ehFixa(c) || ehElasticaPorPosicao(c) ? larguraDoCodigo(c) : larguraExata ? c.getSize() : c.columnDef.size ?? 150;
  const deslocamento = /* @__PURE__ */ new Map();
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
  const larguraMinima = temElastica || larguraExata ? table.getVisibleLeafColumns().reduce((soma, c) => soma + larguraDaColuna(c), 0) + (temSelecao ? LARGURA_SELECAO : 0) : void 0;
  const colunasVisiveis = table.getVisibleLeafColumns().length + (temSelecao ? 1 : 0) + (temPreenchimento ? 1 : 0);
  const multiOrdenacao = sorting.length > 1;
  const ordemVisivel = [
    ...table.getLeftVisibleLeafColumns(),
    ...table.getCenterVisibleLeafColumns(),
    ...table.getRightVisibleLeafColumns()
  ].map((c) => c.id);
  const ladoDe = (id) => table.getColumn(id)?.getIsPinned() || "centro";
  const ultimaEsquerda = fixasEsquerda[fixasEsquerda.length - 1]?.id;
  const primeiraDireita = fixasDireita[0]?.id;
  const selecaoFixa = temSelecao && fixasEsquerda.length > 0;
  function fixacao(column) {
    const lado = column.getIsPinned();
    if (lado === "left") {
      return {
        style: { position: "sticky", left: deslocamento.get(column.id) ?? 0 },
        classe: `z-[2] ${column.id === ultimaEsquerda ? SOMBRA_FIXA_ESQUERDA : ""}`
      };
    }
    if (lado === "right") {
      return {
        style: { position: "sticky", right: deslocamento.get(column.id) ?? 0 },
        classe: `z-[2] ${column.id === primeiraDireita ? SOMBRA_FIXA_DIREITA : ""}`
      };
    }
    return { style: {}, classe: "" };
  }
  function fundoFixo(selecionada) {
    const base = selecionada && temSelecao ? FUNDO_FIXO_SELECIONADO : "bg-(--trt-fundo)";
    const hover = onRowClick ? FUNDO_FIXO_HOVER_CLICAVEL : FUNDO_FIXO_HOVER;
    return `${base} ${hover}`;
  }
  function comPreenchimento(itens, colunasDaLinha, extra) {
    if (!extra) return itens;
    const i = colunasDaLinha.findIndex((c) => c.getIsPinned() === "right");
    const posicao = i < 0 ? itens.length : i;
    return [...itens.slice(0, posicao), extra, ...itens.slice(posicao)];
  }
  const qtdGruposCabecalho = table.getHeaderGroups().length;
  const temBarra = !!(enableGlobalFilter || enableColumnVisibility || enableColumnPinning || onLayoutChange || toolbarActions || filtros);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      ref: raizRef,
      style: variaveisDeCor(cores),
      className: `rounded-2xl border border-(--trt-borda) bg-(--trt-fundo) text-(--trt-texto) shadow-sm ${className}`,
      children: [
        temBarra && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-(--trt-borda) px-4 py-3", children: [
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
            onLayoutChange && // O span segura a dica: botão desativado não recebe eventos do
            // mouse, mas o :hover do span continua funcionando.
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "group/dica relative inline-flex", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  onClick: restaurarPadrao,
                  disabled: estaNoPadrao,
                  "aria-label": "Formato padr\xE3o",
                  "aria-describedby": idDica,
                  className: "inline-flex items-center rounded-md border border-(--trt-borda) bg-(--trt-fundo) p-2 text-(--trt-texto) transition-colors hover:bg-(--trt-fundo-cabecalho) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-(--trt-fundo)",
                  children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeReticencias, { className: "size-5" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "span",
                {
                  id: idDica,
                  role: "tooltip",
                  className: "pointer-events-none absolute top-full left-1/2 z-30 mt-1.5 -translate-x-1/2 rounded-md bg-(--trt-texto) px-2 py-1 text-xs font-medium whitespace-nowrap text-(--trt-fundo) opacity-0 shadow-md transition-opacity duration-150 group-focus-within/dica:opacity-100 group-hover/dica:opacity-100",
                  children: "Formato padr\xE3o"
                }
              )
            ] }),
            (enableColumnVisibility || enableColumnPinning) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              MenuColunas,
              {
                table,
                ocultar: enableColumnVisibility,
                fixar: enableColumnPinning,
                onRestaurarOrdem: enableColumnOrdering && columnOrder.length > 0 ? () => table.resetColumnOrder(true) : void 0,
                onRestaurarFixas: enableColumnPinning && JSON.stringify(columnPinning) !== JSON.stringify(fixasPadrao) ? () => table.setColumnPinning(fixasPadrao) : void 0
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `overflow-x-auto ${temBarra ? "" : "rounded-t-2xl"}`, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "table",
          {
            className: `w-full border-collapse text-sm ${temElastica || larguraExata ? "table-fixed" : ""} ${table.getState().columnSizingInfo.isResizingColumn ? "cursor-col-resize select-none" : ""}`,
            style: larguraMinima ? { minWidth: larguraMinima } : void 0,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { className: "bg-(--trt-fundo-cabecalho)", children: table.getHeaderGroups().map((headerGroup, indiceGrupo) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
                temSelecao && indiceGrupo === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "th",
                  {
                    scope: "col",
                    rowSpan: qtdGruposCabecalho,
                    style: { width: LARGURA_SELECAO, ...selecaoFixa ? { position: "sticky", left: 0 } : {} },
                    className: `px-3 py-2.5 text-center ${selecaoFixa ? "z-[2] bg-(--trt-fundo-cabecalho)" : ""}`,
                    children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      CaixaMarcacao,
                      {
                        checked: table.getIsAllPageRowsSelected(),
                        indeterminada: table.getIsSomePageRowsSelected(),
                        onChange: table.getToggleAllPageRowsSelectedHandler(),
                        disabled: table.getRowModel().rows.length === 0,
                        "aria-label": "Selecionar todas as linhas vis\xEDveis",
                        title: "Selecionar todas as linhas vis\xEDveis"
                      }
                    )
                  }
                ),
                comPreenchimento(headerGroup.headers.map((header) => {
                  const { column } = header;
                  const align = column.columnDef.meta?.align ?? "left";
                  const ordenacao = column.getIsSorted();
                  const elastica = ehElastica(column);
                  const fixa = fixacao(column);
                  const largura = elastica ? void 0 : ehFixa(column) ? larguraDoCodigo(column) : larguraExata ? header.getSize() : column.columnDef.size;
                  const rotulo = rotuloDaColuna(column);
                  const podeRedimensionar = enableColumnResizing && !elastica && !ehFixa(column) && !header.isPlaceholder && column.getCanResize();
                  const podeMover = enableColumnOrdering && !ehFixa(column) && !header.isPlaceholder && header.subHeaders.length === 0;
                  const indicadorSoltura = arrastando && arrastando !== column.id && alvoSoltura === column.id ? ordemVisivel.indexOf(arrastando) < ordemVisivel.indexOf(column.id) ? "shadow-[inset_-3px_0_0_var(--trt-primaria)]" : "shadow-[inset_3px_0_0_var(--trt-primaria)]" : "";
                  const conteudo = header.isPlaceholder ? null : column.getCanSort() ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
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
                  ) : (0, import_react_table.flexRender)(column.columnDef.header, header.getContext());
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "th",
                    {
                      scope: "col",
                      colSpan: header.colSpan > 1 ? header.colSpan : void 0,
                      style: largura || fixa.classe ? { ...largura ? { width: largura } : {}, ...fixa.style } : void 0,
                      "aria-sort": ordenacao === "asc" ? "ascending" : ordenacao === "desc" ? "descending" : void 0,
                      onDragOver: podeMover ? (e) => {
                        if (!arrastando || arrastando === column.id) return;
                        if (ladoDe(arrastando) !== ladoDe(column.id)) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = "move";
                        if (alvoSoltura !== column.id) setAlvoSoltura(column.id);
                      } : void 0,
                      onDrop: podeMover ? (e) => {
                        e.preventDefault();
                        if (arrastando && arrastando !== column.id && ladoDe(arrastando) === ladoDe(column.id)) {
                          moverColuna(arrastando, column.id);
                        }
                        setArrastando(null);
                        setAlvoSoltura(null);
                      } : void 0,
                      className: `px-4 py-2.5 font-semibold whitespace-nowrap text-(--trt-texto) ${ALINHAMENTO[align]} ${podeRedimensionar ? "relative" : ""} ${enableColumnResizing ? "overflow-hidden" : ""} ${arrastando === column.id ? "opacity-50" : ""} ${fixa.classe ? `${fixa.classe} bg-(--trt-fundo-cabecalho)` : ""} ${indicadorSoltura}`,
                      children: [
                        podeMover ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                          "div",
                          {
                            className: `flex min-w-0 items-center gap-1 ${align === "right" ? "justify-end" : align === "center" ? "justify-center" : ""}`,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                                "span",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  draggable: true,
                                  "data-trt-mover": column.id,
                                  "aria-label": `Mover a coluna ${rotulo} (setas esquerda e direita)`,
                                  title: "Arraste para reordenar (ou use as setas \u2190 \u2192)",
                                  onDragStart: (e) => {
                                    e.dataTransfer.effectAllowed = "move";
                                    e.dataTransfer.setData("text/plain", column.id);
                                    const th = e.currentTarget.closest("th");
                                    if (th) e.dataTransfer.setDragImage(th, 16, 16);
                                    setArrastando(column.id);
                                  },
                                  onDragEnd: () => {
                                    setArrastando(null);
                                    setAlvoSoltura(null);
                                  },
                                  onKeyDown: (e) => {
                                    const i = ordemVisivel.indexOf(column.id);
                                    const vizinho = e.key === "ArrowLeft" ? ordemVisivel[i - 1] : e.key === "ArrowRight" ? ordemVisivel[i + 1] : void 0;
                                    if (vizinho && ladoDe(vizinho) === ladoDe(column.id)) {
                                      e.preventDefault();
                                      moverColuna(column.id, vizinho, true);
                                    }
                                  },
                                  className: "-ml-1.5 shrink-0 cursor-grab rounded p-0.5 text-(--trt-texto)/35 transition-colors hover:text-(--trt-texto)/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) active:cursor-grabbing",
                                  children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeArrastar, { className: "size-3.5" })
                                }
                              ),
                              conteudo
                            ]
                          }
                        ) : conteudo,
                        podeRedimensionar && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                          "div",
                          {
                            role: "separator",
                            "aria-orientation": "vertical",
                            "aria-label": `Largura da coluna ${rotulo} (setas esquerda e direita)`,
                            "aria-valuenow": header.getSize(),
                            "aria-valuemin": column.columnDef.minSize ?? LARGURA_MINIMA_COLUNA,
                            tabIndex: 0,
                            title: "Arraste para mudar a largura (duplo clique volta ao padr\xE3o)",
                            onMouseDown: header.getResizeHandler(),
                            onTouchStart: header.getResizeHandler(),
                            onDoubleClick: () => column.resetSize(),
                            onKeyDown: (e) => {
                              const delta = e.key === "ArrowLeft" ? -PASSO_TECLADO : e.key === "ArrowRight" ? PASSO_TECLADO : 0;
                              if (!delta) return;
                              e.preventDefault();
                              const minimo = column.columnDef.minSize ?? LARGURA_MINIMA_COLUNA;
                              const maximo = column.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER;
                              const nova = Math.min(maximo, Math.max(minimo, column.getSize() + delta));
                              table.setColumnSizing((s) => ({ ...s, [column.id]: nova }));
                            },
                            className: "group/alca absolute top-0 right-0 z-[1] flex h-full w-2.5 cursor-col-resize touch-none justify-end select-none focus:outline-none",
                            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                              "span",
                              {
                                className: `h-full w-0.5 transition-colors group-hover/alca:bg-(--trt-primaria) group-focus-visible/alca:bg-(--trt-primaria) ${column.getIsResizing() ? "bg-(--trt-primaria)" : "bg-(--trt-borda)"}`
                              }
                            )
                          }
                        )
                      ]
                    },
                    header.id
                  );
                }), headerGroup.headers.map((h) => h.column), temPreenchimento && indiceGrupo === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { "aria-hidden": "true", rowSpan: qtdGruposCabecalho, className: "p-0" }, "trt-preenchimento") : null)
              ] }, headerGroup.id)) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: table.getRowModel().rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "td",
                {
                  colSpan: colunasVisiveis,
                  className: "px-4 py-10 text-center text-(--trt-texto)/60",
                  children: globalFilter !== "" && totalBruto > 0 ? `Nenhum resultado para "${globalFilter}".` : emptyMessage
                }
              ) }) : table.getRowModel().rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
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
                  "aria-selected": temSelecao ? row.getIsSelected() : void 0,
                  className: `group/linha border-t border-(--trt-borda) transition-colors ${temSelecao && row.getIsSelected() ? "bg-(--trt-primaria)/10" : ""} ${onRowClick ? "cursor-pointer hover:bg-(--trt-fundo-cabecalho) focus:bg-(--trt-fundo-cabecalho) focus:outline-none" : "hover:bg-(--trt-fundo-cabecalho)/60"} ${rowClassName?.(row.original) ?? ""}`,
                  children: [
                    temSelecao && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "td",
                      {
                        style: selecaoFixa ? { position: "sticky", left: 0 } : void 0,
                        className: `px-3 py-2.5 text-center ${selecaoFixa ? `z-[2] ${fundoFixo(row.getIsSelected())}` : ""}`,
                        onClick: (e) => {
                          e.stopPropagation();
                          if (e.target === e.currentTarget && row.getCanSelect()) row.toggleSelected();
                        },
                        onKeyDown: (e) => e.stopPropagation(),
                        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                          CaixaMarcacao,
                          {
                            checked: row.getIsSelected(),
                            disabled: !row.getCanSelect(),
                            onChange: row.getToggleSelectedHandler(),
                            "aria-label": "Selecionar linha"
                          }
                        )
                      }
                    ),
                    comPreenchimento(row.getVisibleCells().map((cell) => {
                      const meta = cell.column.columnDef.meta;
                      const valor = cell.getValue();
                      const fixa = fixacao(cell.column);
                      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "td",
                        {
                          style: fixa.classe ? fixa.style : void 0,
                          className: `max-w-0 px-4 py-2.5 ${meta?.wrap ? "" : "truncate whitespace-nowrap"} ${ALINHAMENTO[meta?.align ?? "left"]} ${fixa.classe ? `${fixa.classe} ${fundoFixo(row.getIsSelected())}` : ""}`,
                          title: !meta?.wrap && typeof valor === "string" ? valor : void 0,
                          children: (0, import_react_table.flexRender)(cell.column.columnDef.cell, cell.getContext())
                        },
                        cell.id
                      );
                    }), row.getVisibleCells().map((c) => c.column), temPreenchimento ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "aria-hidden": "true", className: "p-0" }, "trt-preenchimento") : null)
                  ]
                },
                row.id
              )) }),
              rodapeTotais && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tfoot", { className: "border-t-2 border-(--trt-borda) bg-(--trt-fundo-cabecalho)/50", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { colSpan: colunasVisiveis, className: "px-4 py-2.5 text-right text-sm", children: rodapeTotais }) }) })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-(--trt-borda) px-4 py-2.5 text-sm text-(--trt-texto)/70", children: [
          qtdSelecionadas > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mr-auto flex items-center gap-2", "aria-live": "polite", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-medium whitespace-nowrap text-(--trt-primaria)", children: qtdSelecionadas === 1 ? "1 selecionada" : `${qtdSelecionadas} selecionadas` }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: () => table.resetRowSelection(true),
                className: "rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria)",
                children: "Limpar sele\xE7\xE3o"
              }
            )
          ] }),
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
  table,
  ocultar,
  fixar,
  onRestaurarOrdem,
  onRestaurarFixas
}) {
  const [aberto, setAberto] = React2.useState(false);
  const containerRef = React2.useRef(null);
  React2.useEffect(() => {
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
  const colunas = table.getAllLeafColumns().filter((c) => c.columnDef.meta?.visibleInShowHideMenu !== false).filter((c) => ocultar && c.getCanHide() || fixar && c.getCanPin());
  const mostrarTodas = (visivel) => table.setColumnVisibility((v) => ({
    ...v,
    ...Object.fromEntries(colunas.filter((c) => c.getCanHide()).map((c) => [c.id, visivel]))
  }));
  if (colunas.length === 0) return null;
  const ocultas = ocultar ? colunas.filter((c) => !c.getIsVisible()).length : 0;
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
        className: `absolute right-0 z-20 mt-2 rounded-xl border border-(--trt-borda) bg-(--trt-fundo) p-2 shadow-lg ${fixar ? "w-72" : "w-60"}`,
        children: [
          ocultar && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-1 border-b border-(--trt-borda) pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: () => mostrarTodas(true),
                className: "flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Mostrar todas"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: () => mostrarTodas(false),
                className: "flex-1 rounded-md px-2 py-1 text-xs font-medium text-(--trt-texto)/70 transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Ocultar todas"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "mt-1 max-h-72 overflow-y-auto", children: colunas.map((coluna) => {
            const rotulo = rotuloDaColuna(coluna);
            const lado = coluna.getIsPinned();
            return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: "flex items-center gap-1", children: [
              ocultar && coluna.getCanHide() ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-(--trt-fundo-cabecalho)", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: coluna.getIsVisible(),
                    onChange: coluna.getToggleVisibilityHandler(),
                    className: "size-4 accent-(--trt-primaria)"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "truncate", children: rotulo })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "min-w-0 flex-1 truncate px-2 py-1.5 text-sm", children: rotulo }),
              fixar && coluna.getCanPin() && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  BotaoFixar,
                  {
                    ativo: lado === "left",
                    rotulo: lado === "left" ? `Soltar a coluna ${rotulo}` : `Fixar a coluna ${rotulo} \xE0 esquerda`,
                    onClick: () => coluna.pin(lado === "left" ? false : "left"),
                    icone: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeFixarEsquerda, { className: "size-3.5" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  BotaoFixar,
                  {
                    ativo: lado === "right",
                    rotulo: lado === "right" ? `Soltar a coluna ${rotulo}` : `Fixar a coluna ${rotulo} \xE0 direita`,
                    onClick: () => coluna.pin(lado === "right" ? false : "right"),
                    icone: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconeFixarDireita, { className: "size-3.5" })
                  }
                )
              ] })
            ] }, coluna.id);
          }) }),
          (onRestaurarOrdem || onRestaurarFixas) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-1 flex flex-col gap-0.5 border-t border-(--trt-borda) pt-2", children: [
            onRestaurarOrdem && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: onRestaurarOrdem,
                className: "w-full rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Restaurar ordem das colunas"
              }
            ),
            onRestaurarFixas && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                onClick: onRestaurarFixas,
                className: "w-full rounded-md px-2 py-1 text-xs font-medium text-(--trt-primaria) transition-colors hover:bg-(--trt-fundo-cabecalho)",
                children: "Restaurar colunas fixas"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function BotaoFixar({
  ativo,
  rotulo,
  onClick,
  icone
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "button",
    {
      type: "button",
      onClick,
      "aria-pressed": ativo,
      "aria-label": rotulo,
      title: rotulo,
      className: `shrink-0 rounded-md p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--trt-primaria) ${ativo ? "bg-(--trt-primaria)/15 text-(--trt-primaria)" : "text-(--trt-texto)/40 hover:bg-(--trt-fundo-cabecalho) hover:text-(--trt-texto)"}`,
      children: icone
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CORES_PADRAO,
  DataTable
});
//# sourceMappingURL=index.cjs.map