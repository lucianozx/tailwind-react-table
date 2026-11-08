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
