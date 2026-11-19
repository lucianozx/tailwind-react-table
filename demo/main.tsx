// Página de testes da DataTable: 1.000 linhas e um painel para ligar/desligar
// cada recurso. Importa de ../src (não da dist): alteração no componente
// aparece ao salvar. Rodar com `npm run demo`.
import * as React from "react";
import { createRoot } from "react-dom/client";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, type CoresTabela, type LayoutTabela, type OnLayoutChange } from "../src";
import { gerarClientes, type Cliente } from "./dados";

const CLIENTES = gerarClientes(1000);
const CHAVE_LAYOUT = "trt-demo:layout"; // "banco de dados" simulado (localStorage)
const CHAVE_CONFIG = "trt-demo:config";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dataBR = (iso: string) => iso.split("-").reverse().join("/");

function criarColunas(elastica: boolean, acoesForaDoMenu: boolean): ColumnDef<Cliente, any>[] {
  return [
    // Como no exemplo do MRT: o id não pode ser fixado.
    { accessorKey: "id", header: "Código", size: 110, enablePinning: false },
    { accessorKey: "nome", header: "Cliente", size: 240, meta: { elastica } },
    { accessorKey: "email", header: "E-mail", size: 260 },
    { accessorKey: "telefone", header: "Telefone", size: 150 },
    { accessorKey: "cidade", header: "Cidade", size: 150 },
    { accessorKey: "estado", header: "UF", size: 70, meta: { align: "center" } },
    {
      accessorKey: "ativo",
      header: "Situação",
      size: 110,
      meta: { filterText: (_l, v) => (v ? "Ativo" : "Inativo"), align: "center" },
      cell: ({ getValue }) =>
        getValue() ? (
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Ativo</span>
        ) : (
          <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">Inativo</span>
        ),
    },
    {
      accessorKey: "valor",
      header: "Faturado",
      size: 140,
      meta: { align: "right", filterText: (_l, v) => moeda.format(v as number) },
      cell: ({ getValue }) => <span className="tabular-nums">{moeda.format(getValue() as number)}</span>,
    },
    { accessorKey: "pedidos", header: "Pedidos", size: 100, meta: { align: "right" } },
    {
      accessorKey: "cadastro",
      header: "Cadastro",
      size: 120,
      meta: { filterText: (_l, v) => dataBR(v as string) },
      cell: ({ getValue }) => dataBR(getValue() as string),
    },
    {
      id: "action",
      header: "Ações",
      size: 100,
      enableSorting: false,
      enableGlobalFilter: false,
      enableHiding: false,
      meta: { label: "Ações", align: "center", visibleInShowHideMenu: !acoesForaDoMenu },
      cell: ({ row }) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            alert(`Ação na linha ${row.original.id}`);
          }}
          className="rounded-md border border-zinc-300 px-2 py-0.5 text-xs hover:bg-zinc-100"
        >
          Abrir
        </button>
      ),
    },
  ];
}

const PALETAS: Record<string, Partial<CoresTabela> | undefined> = {
  "Padrão (#123F36)": undefined,
  Azul: { primaria: "#1d4ed8", fundoCabecalho: "#eff6ff", borda: "#bfdbfe" },
  Escuro: { primaria: "#5eead4", fundo: "#0f1716", fundoCabecalho: "#18231f", borda: "#2a3a35", texto: "#e2ece9" },
};

interface Config {
  enableGlobalFilter: boolean;
  enableColumnVisibility: boolean;
  enableRowSelection: boolean;
  soAtivosSelecionaveis: boolean;
  enableColumnResizing: boolean;
  enableColumnOrdering: boolean;
  enableColumnPinning: boolean;
  fixasIniciais: string;
  acoesForaDoMenu: boolean;
  elastica: boolean;
  lastColumnElastic: boolean;
  linhaClicavel: boolean;
  esmaecerInativos: boolean;
  filtroSituacao: boolean;
  botaoExtra: boolean;
  totais: boolean;
  ordenacaoInicial: boolean;
  autosave: boolean;
  atraso: number;
  paginacao: number;
  paleta: string;
}

const CONFIG_PADRAO: Config = {
  enableGlobalFilter: true,
  enableColumnVisibility: true,
  enableRowSelection: true,
  soAtivosSelecionaveis: false,
  enableColumnResizing: true,
  enableColumnOrdering: true,
  enableColumnPinning: true,
  fixasIniciais: "", // sem initialState: nenhuma coluna fixa de início
  acoesForaDoMenu: false,
  elastica: false,
  lastColumnElastic: false,
  linhaClicavel: true,
  esmaecerInativos: false,
  filtroSituacao: true,
  botaoExtra: true,
  totais: true,
  ordenacaoInicial: false,
  autosave: true,
  atraso: 3000,
  paginacao: 10,
  paleta: "Padrão (#123F36)",
};

function lerJSON<T>(chave: string): T | null {
  try {
    const t = localStorage.getItem(chave);
    return t ? (JSON.parse(t) as T) : null;
  } catch {
    return null;
  }
}

function App() {
  const [config, setConfig] = React.useState<Config>(() => {
    const salva = { ...CONFIG_PADRAO, ...lerJSON<Partial<Config>>(CHAVE_CONFIG) };
    // Opções guardadas no navegador com o padrão da v0.3.0 passam para o
    // atual (sem colunas fixas). Até a v0.3.0 a coluna de ações se chamava
    // "acoes". Valor digitado à mão é mantido.
    const PADROES_ANTIGOS = [
      '{ "left": ["teste", "nome"], "right": ["acoes"] }',
      '{ "left": ["teste", "nome"], "right": ["action"] }',
    ];
    const fixas = PADROES_ANTIGOS.includes(salva.fixasIniciais)
      ? CONFIG_PADRAO.fixasIniciais
      : salva.fixasIniciais.replace(/"acoes"/g, '"action"');
    return { ...salva, fixasIniciais: fixas };
  });
  const [geracao, setGeracao] = React.useState(0); // muda a key → recria a tabela
  const [selecionados, setSelecionados] = React.useState<Cliente[]>([]);
  const [situacao, setSituacao] = React.useState<"todos" | "ativos" | "inativos">("todos");
  const [layoutBanco, setLayoutBanco] = React.useState<LayoutTabela | null>(() => lerJSON(CHAVE_LAYOUT));
  const [gravacoes, setGravacoes] = React.useState<{ hora: string; layout: LayoutTabela }[]>([]);
  const [eventos, setEventos] = React.useState<string[]>([]);

  const registrar = (texto: string) =>
    setEventos((e) => [`${new Date().toLocaleTimeString("pt-BR")} — ${texto}`, ...e].slice(0, 30));

  const mudar = <K extends keyof Config>(chave: K, valor: Config[K]) => {
    const nova = { ...config, [chave]: valor };
    setConfig(nova);
    try {
      localStorage.setItem(CHAVE_CONFIG, JSON.stringify(nova));
    } catch {
      /* sem localStorage: segue sem lembrar */
    }
    setGeracao((g) => g + 1);
  };

  let fixasIniciais: { left?: string[]; right?: string[] } | undefined;
  let erroFixas = "";
  try {
    fixasIniciais = config.fixasIniciais.trim() ? JSON.parse(config.fixasIniciais) : undefined;
  } catch {
    erroFixas = "JSON inválido";
  }

  const colunas = React.useMemo(
    () => criarColunas(config.elastica, config.acoesForaDoMenu),
    [config.elastica, config.acoesForaDoMenu],
  );
  const dados = React.useMemo(
    () =>
      situacao === "todos" ? CLIENTES : CLIENTES.filter((c) => c.ativo === (situacao === "ativos")),
    [situacao],
  );
  const totalFaturado = dados.reduce((s, c) => s + c.valor, 0);

  // "Grava no banco": aqui é o localStorage, com um atraso fingindo a rede.
  // "Formato padrão" chama com (null, "delete"): apaga o registro.
  const salvarLayout: OnLayoutChange = async (layout, acao) => {
    await new Promise((r) => setTimeout(r, 150));
    if (acao === "delete") {
      localStorage.removeItem(CHAVE_LAYOUT);
      setLayoutBanco(null);
      registrar('onLayoutChange(null, "delete"): layout apagado do banco');
      return;
    }
    localStorage.setItem(CHAVE_LAYOUT, JSON.stringify(layout));
    setLayoutBanco(layout);
    setGravacoes((g) => [{ hora: new Date().toLocaleTimeString("pt-BR"), layout }, ...g].slice(0, 10));
    registrar('onLayoutChange(layout, "salvar"): layout gravado');
  };

  const chave = `${geracao}`;

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-4 p-4 lg:flex-row lg:items-start">
      {/* ── Painel de controles ── */}
      <aside className="flex w-full shrink-0 flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 text-sm lg:sticky lg:top-4 lg:w-80">
        <div>
          <h1 className="text-base font-semibold">DataTable — página de testes</h1>
          <p className="text-xs text-zinc-500">
            {CLIENTES.length.toLocaleString("pt-BR")} linhas fictícias. Mudar uma opção recria a tabela.
          </p>
        </div>

        <Grupo titulo="Recursos">
          <Opcao rotulo="Busca global" valor={config.enableGlobalFilter} onChange={(v) => mudar("enableGlobalFilter", v)} />
          <Opcao rotulo="Mostrar/ocultar colunas" valor={config.enableColumnVisibility} onChange={(v) => mudar("enableColumnVisibility", v)} />
          <Opcao rotulo="Seleção de linhas" valor={config.enableRowSelection} onChange={(v) => mudar("enableRowSelection", v)} />
          <Opcao recuo rotulo="…só clientes ativos" valor={config.soAtivosSelecionaveis} onChange={(v) => mudar("soAtivosSelecionaveis", v)} />
          <Opcao rotulo="Redimensionar colunas" valor={config.enableColumnResizing} onChange={(v) => mudar("enableColumnResizing", v)} />
          <Opcao rotulo="Reordenar colunas" valor={config.enableColumnOrdering} onChange={(v) => mudar("enableColumnOrdering", v)} />
          <Opcao rotulo="Fixar pelo menu (botões ⇤ ⇥)" valor={config.enableColumnPinning} onChange={(v) => mudar("enableColumnPinning", v)} />
          <label className="flex flex-col gap-1">
            <span className="text-xs text-zinc-500">
              initialState.columnPinning (fixa pelo código, com ou sem os botões)
            </span>
            <input
              // key: o campo é não controlado; muda quando o exemplo abaixo o preenche.
              key={config.fixasIniciais}
              defaultValue={config.fixasIniciais}
              placeholder='{ "right": ["action"] }'
              onBlur={(e) => mudar("fixasIniciais", e.target.value)}
              className="rounded-md border border-zinc-300 px-2 py-1 font-mono text-xs"
            />
            {erroFixas && <span className="text-xs text-red-600">{erroFixas}</span>}
            <span className="text-[11px] text-zinc-400">
              ids: id, nome, email, telefone, cidade, estado, ativo, valor, pedidos, cadastro, action
            </span>
          </label>
          <Opcao rotulo="Ações fora do menu Colunas (visibleInShowHideMenu)" valor={config.acoesForaDoMenu} onChange={(v) => mudar("acoesForaDoMenu", v)} />
          <Opcao rotulo="Coluna Cliente elástica" valor={config.elastica} onChange={(v) => mudar("elastica", v)} />
          <Opcao rotulo="Última coluna elástica (enableLastColumnElastic)" valor={config.lastColumnElastic} onChange={(v) => mudar("lastColumnElastic", v)} />
          <div className="ml-6 flex min-w-0 flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                const nova: Config = {
                  ...config,
                  lastColumnElastic: true,
                  elastica: false,
                  enableColumnResizing: true,
                  enableColumnOrdering: true,
                  fixasIniciais: '{ "right": ["action"] }',
                };
                setConfig(nova);
                try {
                  localStorage.setItem(CHAVE_CONFIG, JSON.stringify(nova));
                } catch {
                  /* sem localStorage: segue sem lembrar */
                }
                setGeracao((g) => g + 1);
              }}
              className="self-start rounded-md border border-zinc-300 px-2 py-1 text-xs hover:bg-zinc-50"
            >
              Aplicar o exemplo
            </button>
            <pre className="max-w-full overflow-x-auto rounded-md bg-zinc-50 p-2 text-[11px] leading-snug text-zinc-600">{`<DataTable
  enableLastColumnElastic
  enableColumnResizing
  enableColumnOrdering
  initialState={{ columnPinning: {
    right: ["action"],
  } }}
/>`}</pre>
            <span className="text-[11px] text-zinc-400">
              Ações fica fixa à direita e a última coluna solta (Cadastro) fica com a sobra. Arraste
              outra coluna para o fim ou oculte a última para ver a elástica mudar.
            </span>
          </div>
        </Grupo>

        <Grupo titulo="Extras">
          <Opcao rotulo="Linha clicável (onRowClick)" valor={config.linhaClicavel} onChange={(v) => mudar("linhaClicavel", v)} />
          <Opcao rotulo="Esmaecer inativos (rowClassName)" valor={config.esmaecerInativos} onChange={(v) => mudar("esmaecerInativos", v)} />
          <Opcao rotulo="Filtro extra (filtros)" valor={config.filtroSituacao} onChange={(v) => mudar("filtroSituacao", v)} />
          <Opcao rotulo="Botão extra (toolbarActions)" valor={config.botaoExtra} onChange={(v) => mudar("botaoExtra", v)} />
          <Opcao rotulo="Linha de totais (rodapeTotais)" valor={config.totais} onChange={(v) => mudar("totais", v)} />
          <Opcao rotulo="Ordenação inicial (Faturado ↓)" valor={config.ordenacaoInicial} onChange={(v) => mudar("ordenacaoInicial", v)} />
          <label className="flex items-center justify-between gap-2">
            <span>Linhas por página</span>
            <select value={config.paginacao} onChange={(e) => mudar("paginacao", Number(e.target.value))} className="rounded-md border border-zinc-300 px-2 py-1">
              {[10, 25, 50, 100].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label className="flex items-center justify-between gap-2">
            <span>Cores</span>
            <select value={config.paleta} onChange={(e) => mudar("paleta", e.target.value)} className="rounded-md border border-zinc-300 px-2 py-1">
              {Object.keys(PALETAS).map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
        </Grupo>

        <Grupo titulo="Layout salvo (autosave)">
          <Opcao rotulo="Salvar layout (onLayoutChange)" valor={config.autosave} onChange={(v) => mudar("autosave", v)} />
          <label className="flex items-center justify-between gap-2">
            <span>Espera (ms)</span>
            <input
              type="number"
              min={0}
              step={500}
              defaultValue={config.atraso}
              onBlur={(e) => mudar("atraso", Math.max(0, Number(e.target.value) || 0))}
              className="w-24 rounded-md border border-zinc-300 px-2 py-1 text-right"
            />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setGeracao((g) => g + 1)} className="flex-1 rounded-md border border-zinc-300 px-2 py-1 hover:bg-zinc-100">
              Reabrir tabela
            </button>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(CHAVE_LAYOUT);
                setLayoutBanco(null);
                setGeracao((g) => g + 1);
                registrar("layout apagado do banco");
              }}
              className="flex-1 rounded-md border border-zinc-300 px-2 py-1 hover:bg-zinc-100"
            >
              Apagar layout
            </button>
          </div>
          <p className="text-xs text-zinc-500">
            "Reabrir" recria a tabela lendo o layout gravado, como uma página nova.
          </p>
        </Grupo>

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem(CHAVE_CONFIG);
            setConfig(CONFIG_PADRAO);
            setGeracao((g) => g + 1);
          }}
          className="rounded-md px-2 py-1 text-xs text-zinc-500 underline hover:text-zinc-800"
        >
          Voltar as opções ao padrão
        </button>
      </aside>

      {/* ── Tabela + saídas ── */}
      <main className="flex min-w-0 flex-1 flex-col gap-4">
        <div className={config.paleta === "Escuro" ? "rounded-2xl bg-[#0b100f] p-3" : ""}>
          <DataTable<Cliente, any>
            key={chave}
            columns={colunas}
            data={dados}
            getRowId={(c) => c.id}
            enableGlobalFilter={config.enableGlobalFilter}
            enableColumnVisibility={config.enableColumnVisibility}
            enableRowSelection={config.enableRowSelection ? (config.soAtivosSelecionaveis ? (c) => c.ativo : true) : false}
            onSelecaoChange={setSelecionados}
            enableColumnResizing={config.enableColumnResizing}
            enableColumnOrdering={config.enableColumnOrdering}
            enableColumnPinning={config.enableColumnPinning}
            initialState={fixasIniciais ? { columnPinning: fixasIniciais } : undefined}
            onRowClick={config.linhaClicavel ? (c) => registrar(`onRowClick: ${c.id} — ${c.nome}`) : undefined}
            rowClassName={config.esmaecerInativos ? (c) => (c.ativo ? "" : "opacity-50") : undefined}
            initialSorting={config.ordenacaoInicial ? [{ id: "valor", desc: true }] : undefined}
            initialPageSize={config.paginacao}
            enableLastColumnElastic={config.lastColumnElastic}
            cores={PALETAS[config.paleta]}
            layoutSalvo={config.autosave ? layoutBanco : undefined}
            onLayoutChange={config.autosave ? salvarLayout : undefined}
            atrasoLayoutMs={config.atraso}
            filtros={
              config.filtroSituacao ? (
                <select
                  value={situacao}
                  onChange={(e) => setSituacao(e.target.value as typeof situacao)}
                  aria-label="Situação"
                  className="rounded-md border border-zinc-300 bg-white px-2 py-2 text-sm text-zinc-800"
                >
                  <option value="todos">Todos</option>
                  <option value="ativos">Só ativos</option>
                  <option value="inativos">Só inativos</option>
                </select>
              ) : undefined
            }
            toolbarActions={
              config.botaoExtra ? (
                <button
                  type="button"
                  disabled={selecionados.length === 0}
                  onClick={() => registrar(`ação em lote: ${selecionados.length} cliente(s)`)}
                  className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100 disabled:opacity-40"
                >
                  Ação em lote ({selecionados.length})
                </button>
              ) : undefined
            }
            rodapeTotais={
              config.totais ? (
                <span>
                  Total faturado ({dados.length.toLocaleString("pt-BR")} clientes):{" "}
                  <strong className="tabular-nums">{moeda.format(totalFaturado)}</strong>
                </span>
              ) : undefined
            }
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <Saida titulo={`Selecionados (${selecionados.length})`}>
            {selecionados.length === 0
              ? "Nenhum."
              : selecionados.slice(0, 50).map((c) => c.id).join(", ") + (selecionados.length > 50 ? " …" : "")}
          </Saida>
          <Saida titulo={`Layout no "banco" (${gravacoes.length} gravações nesta sessão)`}>
            {layoutBanco ? JSON.stringify(layoutBanco, null, 2) : "Nada gravado."}
            {gravacoes.length > 0 && `\n\nÚltimas gravações: ${gravacoes.map((g) => g.hora).join(", ")}`}
          </Saida>
          <Saida titulo="Eventos">{eventos.length ? eventos.join("\n") : "Nenhum."}</Saida>
        </div>
      </main>
    </div>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-1.5 border-t border-zinc-200 pt-3">
      <legend className="pr-2 text-xs font-semibold tracking-wide text-zinc-500 uppercase">{titulo}</legend>
      {children}
    </fieldset>
  );
}

function Opcao({ rotulo, valor, onChange, recuo }: { rotulo: string; valor: boolean; onChange: (v: boolean) => void; recuo?: boolean }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2 ${recuo ? "ml-6 text-zinc-600" : ""}`}>
      <input type="checkbox" checked={valor} onChange={(e) => onChange(e.target.checked)} className="size-4" />
      {rotulo}
    </label>
  );
}

function Saida({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-3">
      <h2 className="mb-2 text-xs font-semibold tracking-wide text-zinc-500 uppercase">{titulo}</h2>
      <pre className="max-h-72 overflow-auto text-xs whitespace-pre-wrap text-zinc-700">{children}</pre>
    </section>
  );
}

createRoot(document.getElementById("app")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
