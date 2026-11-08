// Gera uma página estática de exemplo (para olhar o visual): node test/demo-html.mjs <css> <saida.html>
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync, writeFileSync } from "node:fs";
import { DataTable } from "../dist/index.js";

const columns = [
  { accessorKey: "codigo", header: "Código", size: 120 },
  { accessorKey: "nome", header: "Cliente", size: 220, meta: { elastica: true } },
  { accessorKey: "cidade", header: "Cidade", size: 160 },
  { accessorKey: "pedidos", header: "Pedidos", size: 110, meta: { align: "right" } },
];
const data = Array.from({ length: 8 }, (_, i) => ({
  codigo: `CLI-${String(i + 1).padStart(6, "0")}`,
  nome: ["Fazenda Boa Vista", "Agropecuária Santa Rita Ltda.", "João Batista Moreira", "Cooperativa do Vale", "Sementes Horizonte", "Maria Fonseca", "Usina Rio Grande", "Clara Ribeiro Nunes"][i],
  cidade: ["Uberaba", "Goiânia", "Uberlândia", "Rio Verde", "Anápolis", "Catalão", "Itumbiara", "Jataí"][i],
  pedidos: [12, 7, 3, 25, 9, 1, 14, 4][i],
}));
const html = renderToStaticMarkup(
  createElement(Fragment, null,
    createElement("h2", { style: { font: "600 14px sans-serif", margin: "0 0 8px" } }, "Cores padrão (#123F36)"),
    createElement(DataTable, { columns, data, initialSorting: [{ id: "pedidos", desc: true }] }),
    createElement("h2", { style: { font: "600 14px sans-serif", margin: "24px 0 8px" } }, "cores={{ primaria: \"#1d4ed8\", fundoCabecalho: \"#eff6ff\", borda: \"#bfdbfe\" }}"),
    createElement(DataTable, { columns, data: data.slice(0, 3), cores: { primaria: "#1d4ed8", fundoCabecalho: "#eff6ff", borda: "#bfdbfe" } }),
  ),
);
writeFileSync(process.argv[3], `<!doctype html><html><head><meta charset="utf-8"><style>${readFileSync(process.argv[2], "utf8")}</style></head><body style="padding:24px;background:#f6f8f7">${html}</body></html>`);
