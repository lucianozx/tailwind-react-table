// Teste de fumaça: o pacote compilado renderiza no servidor com dados, cores
// padrão e cores passadas por parâmetro.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DataTable, CORES_PADRAO } from "../dist/index.js";

const columns = [
  { accessorKey: "nome", header: "Nome" },
  { accessorKey: "cidade", header: "Cidade" },
];
const data = [
  { nome: "Ana", cidade: "São Paulo" },
  { nome: "Bruno", cidade: "Goiânia" },
];

test("renderiza linhas, cabeçalho e paginação", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data }));
  assert.match(html, /<table/);
  assert.match(html, /Ana/);
  assert.match(html, /Goiânia/);
  assert.match(html, /1–2 de 2/);
  assert.match(html, /<svg/);
});

test("cores padrão no tom #123F36", () => {
  assert.equal(CORES_PADRAO.primaria, "#123F36");
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data }));
  assert.match(html, /--trt-primaria:#123F36/);
});

test("cores por parâmetro substituem só o que foi passado", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data, cores: { primaria: "var(--primary)" } }));
  assert.match(html, /--trt-primaria:var\(--primary\)/);
  assert.match(html, /--trt-borda:#D5E1DD/);
});

test("lista vazia mostra a mensagem", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data: [], emptyMessage: "Nada aqui." }));
  assert.match(html, /Nada aqui\./);
});

test("sem as props novas, nada de seleção, alça de mover nem de largura", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data }));
  assert.doesNotMatch(html, /type="checkbox"/);
  assert.doesNotMatch(html, /data-trt-mover/);
  assert.doesNotMatch(html, /role="separator"/);
});

test("enableRowSelection: caixa em cada linha e uma no cabeçalho para as visíveis", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data, enableRowSelection: true }));
  assert.equal(html.match(/type="checkbox"/g)?.length, data.length + 1);
  assert.match(html, /aria-label="Selecionar todas as linhas visíveis"/);
  assert.equal(html.match(/aria-label="Selecionar linha"/g)?.length, data.length);
  assert.match(html, /aria-selected="false"/);
});

test("enableRowSelection com função desativa a caixa das linhas recusadas", () => {
  const html = renderToStaticMarkup(
    createElement(DataTable, { columns, data, enableRowSelection: (l) => l.nome === "Ana" }),
  );
  assert.equal(html.match(/<input[^>]*disabled=""[^>]*aria-label="Selecionar linha"/g)?.length, 1);
});

test("enableColumnOrdering: alça de mover em cada coluna", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data, enableColumnOrdering: true }));
  assert.match(html, /data-trt-mover="nome"/);
  assert.match(html, /data-trt-mover="cidade"/);
  assert.match(html, /draggable="true"/);
  assert.match(html, /aria-label="Mover a coluna Nome/);
});

test("enableColumnResizing: alça de largura, layout fixo e coluna de sobra", () => {
  const html = renderToStaticMarkup(createElement(DataTable, { columns, data, enableColumnResizing: true }));
  assert.equal(html.match(/role="separator"/g)?.length, columns.length);
  assert.match(html, /table-fixed/);
  assert.match(html, /width:150px/);
  assert.match(html, /min-width:300px/);
  assert.match(html, /<th aria-hidden="true"/);
});

test("enableColumnResizing com coluna elástica: sem alça nela e sem coluna de sobra", () => {
  const cols = [{ ...columns[0], meta: { elastica: true } }, columns[1]];
  const html = renderToStaticMarkup(createElement(DataTable, { columns: cols, data, enableColumnResizing: true }));
  assert.equal(html.match(/role="separator"/g)?.length, 1);
  assert.doesNotMatch(html, /<th aria-hidden="true"/);
});

// ── layoutSalvo: o JSON vem do banco e pode estar velho ou inválido ──
const colunas4 = [
  { accessorKey: "a", header: "A" },
  { accessorKey: "b", header: "B" },
  { accessorKey: "c", header: "C" },
  { accessorKey: "d", header: "D" },
];
const linha4 = [{ a: "a1", b: "b1", c: "c1", d: "d1" }];
const ordemDoCabecalho = (html) =>
  [...html.matchAll(/data-trt-mover="([^"]+)"/g)].map((m) => m[1]).join(",");
const renderLayout = (layoutSalvo, extra = {}) =>
  renderToStaticMarkup(
    createElement(DataTable, {
      columns: colunas4,
      data: linha4,
      enableColumnOrdering: true,
      enableColumnResizing: true,
      layoutSalvo,
      ...extra,
    }),
  );

test("layoutSalvo aplica ordem, largura, visibilidade e ordenação", () => {
  const html = renderLayout({
    versao: 1,
    ordenacao: [{ id: "c", desc: true }],
    ordemColunas: ["d", "c", "b", "a"],
    larguras: { b: 333 },
    colunasVisiveis: { a: false },
  });
  assert.equal(ordemDoCabecalho(html), "d,c,b");
  assert.match(html, /width:333px/);
  assert.match(html, /aria-sort="descending"/);
});

test("layoutSalvo com coluna removida não atrapalha as outras", () => {
  const html = renderLayout({
    ordenacao: [{ id: "removida", desc: true }, { id: "b", desc: false }],
    ordemColunas: ["removida", "c", "a", "b", "d"],
    larguras: { removida: 500, a: 200 },
    colunasVisiveis: { removida: false, d: false },
  });
  assert.equal(ordemDoCabecalho(html), "c,a,b");
  assert.match(html, /width:200px/);
  assert.doesNotMatch(html, /"width:500px"/);
  assert.match(html, /aria-sort="ascending"/);
});

test("layoutSalvo antigo: coluna nova entra no lugar padrão e com o padrão", () => {
  // O JSON é de quando só existiam a, b e d (c foi criada depois).
  const html = renderLayout({ ordemColunas: ["d", "a", "b"], larguras: { d: 90 } });
  assert.equal(ordemDoCabecalho(html), "d,a,b,c");
  assert.match(html, /width:90px/);
  assert.equal(html.match(/width:150px/g)?.length, 3);
});

test("layoutSalvo inválido ou adulterado cai no padrão sem erro", () => {
  for (const ruim of [
    "texto",
    42,
    [],
    { ordemColunas: "a,b", larguras: [1, 2], colunasVisiveis: null, ordenacao: {} },
    { larguras: { a: "999", b: Infinity, c: -50, d: 1e9 }, colunasVisiveis: { a: "false" } },
    JSON.parse('{"larguras":{"__proto__":{"a":1}},"colunasVisiveis":{"__proto__":{"a":false}}}'),
  ]) {
    const html = renderLayout(ruim);
    assert.equal(ordemDoCabecalho(html), "a,b,c,d", JSON.stringify(ruim));
  }
  const html = renderLayout({ larguras: { c: -50, d: 1e9 } });
  assert.match(html, /"width:60px"/); // mínimo
  assert.match(html, /"width:4000px"/); // teto
});

test("layoutSalvo não reordena nem oculta quando o recurso está desligado", () => {
  const html = renderToStaticMarkup(
    createElement(DataTable, {
      columns: colunas4,
      data: linha4,
      enableColumnVisibility: false,
      layoutSalvo: { ordemColunas: ["d", "c", "b", "a"], colunasVisiveis: { a: false } },
    }),
  );
  assert.match(html, /<th[^>]*>.*A.*B.*C.*D/s);
  assert.match(html, />a1</);
});

// ── enableColumnPinning + initialState.columnPinning ──
const ordemTh = (html) =>
  [...html.matchAll(/<th[^>]*>(?:<div[^>]*>)?(?:<span[^>]*>.*?<\/span>)?<button[^>]*>([A-D])/g)].map((m) => m[1]).join(",");

test("initialState.columnPinning: fixas à esquerda e à direita, id inexistente ignorado", () => {
  const html = renderToStaticMarkup(
    createElement(DataTable, {
      columns: colunas4,
      data: linha4,
      enableColumnPinning: true,
      initialState: { columnPinning: { left: ["teste", "b"], right: ["c"] } },
    }),
  );
  assert.equal(ordemTh(html), "B,A,D,C");
  assert.match(html, /style="width:150px;position:sticky;left:0"/);
  assert.match(html, /style="width:150px;position:sticky;right:0"/);
  // a coluna de sobra fica antes das fixas à direita
  assert.match(html, /D<svg[\s\S]*?<\/th><th aria-hidden="true"[^>]*><\/th><th[^>]*right:0"/);
  assert.match(html, /<td style="position:sticky;left:0"[^>]*>b1<\/td><td[^>]*>a1/);
});

test("initialState.columnPinning é ignorado sem enableColumnPinning", () => {
  const html = renderToStaticMarkup(
    createElement(DataTable, {
      columns: colunas4,
      data: linha4,
      initialState: { columnPinning: { left: ["b"], right: ["c"] } },
    }),
  );
  assert.equal(ordemTh(html), "A,B,C,D");
  assert.doesNotMatch(html, /sticky/);
});

test("coluna com enablePinning: false não é fixada", () => {
  const cols = colunas4.map((c) => (c.accessorKey === "b" ? { ...c, enablePinning: false } : c));
  const html = renderToStaticMarkup(
    createElement(DataTable, {
      columns: cols,
      data: linha4,
      enableColumnPinning: true,
      initialState: { columnPinning: { left: ["b", "d"] } },
    }),
  );
  assert.equal(ordemTh(html), "D,A,B,C");
});

test("seleção + fixas à esquerda: a coluna das caixas também fica fixa e as fixas começam depois dela", () => {
  const html = renderToStaticMarkup(
    createElement(DataTable, {
      columns: colunas4,
      data: linha4,
      enableRowSelection: true,
      enableColumnPinning: true,
      initialState: { columnPinning: { left: ["a", "b"] } },
    }),
  );
  assert.match(html, /<th scope="col" rowSpan="1" style="width:44px;position:sticky;left:0"/);
  assert.match(html, /left:44px/);
  assert.match(html, /left:194px/);
});

test("layoutSalvo.colunasFixas substitui o initialState e é validado", () => {
  const html = renderLayout(
    { colunasFixas: { left: ["sumiu", "d", "d"], right: ["d", "a", 7] } },
    { enableColumnPinning: true, initialState: { columnPinning: { left: ["b"] } } },
  );
  assert.equal(ordemDoCabecalho(html), "d,b,c,a");
  assert.match(html, /right:0"/);
});
