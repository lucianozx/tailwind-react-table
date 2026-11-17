import type {
  ColumnDef,
  ColumnPinningState,
  ColumnOrderState,
  ColumnSizingState,
  RowData,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";

/**
 * Layout da tabela que o usuário montou: ordenação, ordem, largura e
 * visibilidade das colunas. É o JSON que `onLayoutChange` entrega para ser
 * gravado e que volta em `layoutSalvo`.
 */
export interface LayoutTabela {
  /** Versão do formato, para migrar no futuro sem quebrar o que está salvo. */
  versao: 1;
  /** Colunas ordenadas, na ordem de prioridade. */
  ordenacao: { id: string; desc: boolean }[];
  /** Ordem das colunas por id. Vazio = ordem das `columns`. */
  ordemColunas: string[];
  /** Largura em px por id de coluna (só as que o usuário mudou). */
  larguras: Record<string, number>;
  /** `false` = coluna oculta. Coluna ausente segue o padrão. */
  colunasVisiveis: Record<string, boolean>;
  /**
   * Colunas fixas à esquerda e à direita. Só aparece quando difere do
   * padrão (`initialState.columnPinning`); ausente = padrão.
   */
  colunasFixas?: { left: string[]; right: string[] };
}

/** Estado da tabela que o layout controla. */
export interface EstadoLayout {
  sorting: SortingState;
  columnOrder: ColumnOrderState;
  columnSizing: ColumnSizingState;
  columnVisibility: VisibilityState;
  columnPinning: ColumnPinningState;
}

/** O que cada coluna aceita, para validar o JSON salvo. */
interface InfoColuna {
  id: string;
  podeOrdenar: boolean;
  podeOcultar: boolean;
  podeFixar: boolean;
  /**
   * `meta.visibleInShowHideMenu: false`: fora do menu Colunas, o usuário não
   * oculta nem fixa/solta a coluna, então visibilidade e fixação dela vêm
   * sempre do código, nunca do JSON salvo.
   */
  foraDoMenu: boolean;
  larguraMinima: number;
  larguraMaxima: number;
}

/** Teto de largura mesmo sem `maxSize`: um JSON adulterado não estica a tabela ao infinito. */
const LARGURA_TETO = 4000;

const ehObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const temChave = (obj: Record<string, unknown>, chave: string) =>
  Object.prototype.hasOwnProperty.call(obj, chave);

/**
 * Colunas folha na ordem padrão, com o id calculado do mesmo jeito que o
 * TanStack: `id` → `accessorKey` (com "." virando "_") → `header` em texto.
 */
export function colunasFolha<TData extends RowData, TValue>(
  columns: ColumnDef<TData, TValue>[],
  larguraMinimaPadrao: number,
): InfoColuna[] {
  const saida: InfoColuna[] = [];
  const percorrer = (lista: ColumnDef<TData, TValue>[]) => {
    for (const def of lista) {
      const filhas = (def as { columns?: ColumnDef<TData, TValue>[] }).columns;
      if (filhas?.length) {
        percorrer(filhas);
        continue;
      }
      const accessorKey = (def as { accessorKey?: unknown }).accessorKey;
      const id =
        def.id ??
        (typeof accessorKey === "string" ? accessorKey.replace(/\./g, "_") : undefined) ??
        (typeof def.header === "string" ? def.header : undefined);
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
        larguraMaxima: Math.max(minima, Math.min(def.maxSize ?? LARGURA_TETO, LARGURA_TETO)),
      });
    }
  };
  percorrer(columns);
  return saida;
}

/**
 * Junta a ordem salva com a ordem atual das colunas: ids que não existem
 * mais saem, e coluna nova entra logo depois da vizinha que a precede na
 * ordem padrão (ou no início, se for a primeira).
 */
export function mesclarOrdem(salva: string[], padrao: string[]): string[] {
  const existentes = new Set(padrao);
  const resultado = [...new Set(salva.filter((id) => existentes.has(id)))];
  if (resultado.length === 0) return [];
  padrao.forEach((id, i) => {
    if (resultado.includes(id)) return;
    const anterior = padrao[i - 1];
    const posicao = anterior === undefined ? 0 : resultado.indexOf(anterior) + 1;
    resultado.splice(posicao, 0, id);
  });
  return resultado;
}

/**
 * Limpa uma fixação vinda de fora (JSON salvo ou `initialState`): só ids de
 * colunas que existem e podem ser fixadas, sem repetir, e uma coluna em um
 * lado só (a esquerda vence).
 */
export function limparFixas(bruto: unknown, colunas: InfoColuna[]): ColumnPinningState {
  const podem = new Set(colunas.filter((c) => c.podeFixar).map((c) => c.id));
  const usados = new Set<string>();
  const lado = (lista: unknown): string[] => {
    if (!Array.isArray(lista)) return [];
    const saida: string[] = [];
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

/**
 * Valida o JSON salvo (vem do banco: pode estar velho, incompleto ou
 * adulterado) e devolve o estado da tabela. Nunca lança erro: o que não for
 * válido fica com o padrão. Só usa o que a tabela permite mudar — com o menu
 * de colunas desligado, por exemplo, uma coluna oculta no JSON não fica
 * presa escondida.
 */
export function estadoDoLayout(
  bruto: unknown,
  colunas: InfoColuna[],
  padrao: EstadoLayout,
  permitido: { ocultar: boolean; reordenar: boolean; redimensionar: boolean; fixar: boolean },
): EstadoLayout {
  if (!ehObjeto(bruto)) return padrao;
  const porId = new Map(colunas.map((c) => [c.id, c]));

  // Ordenação: lista salva vazia é escolha do usuário (sem ordem); lista que
  // ficou vazia porque as colunas sumiram volta para a ordenação padrão.
  let sorting = padrao.sorting;
  if (Array.isArray(bruto.ordenacao)) {
    const vistos = new Set<string>();
    const validos: SortingState = [];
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
    const ids = bruto.ordemColunas.filter((v): v is string => typeof v === "string");
    columnOrder = mesclarOrdem(
      ids,
      colunas.map((c) => c.id),
    );
  }

  const columnSizing: ColumnSizingState = { ...padrao.columnSizing };
  if (permitido.redimensionar && ehObjeto(bruto.larguras)) {
    for (const c of colunas) {
      if (!temChave(bruto.larguras, c.id)) continue;
      const valor = bruto.larguras[c.id];
      if (typeof valor !== "number" || !Number.isFinite(valor)) continue;
      columnSizing[c.id] = Math.round(Math.min(c.larguraMaxima, Math.max(c.larguraMinima, valor)));
    }
  }

  const columnVisibility: VisibilityState = { ...padrao.columnVisibility };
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
    // Colunas fora do menu ficam onde o código as pôs: no início das fixas
    // à esquerda e no fim das fixas à direita.
    const fora = new Set(colunas.filter((c) => c.foraDoMenu).map((c) => c.id));
    const doCodigo = (lista: string[] | undefined) => (lista ?? []).filter((id) => fora.has(id));
    const doUsuario = (lista: string[] | undefined) => (lista ?? []).filter((id) => !fora.has(id));
    columnPinning = {
      left: [...doCodigo(padrao.columnPinning.left), ...doUsuario(salvas.left)],
      right: [...doUsuario(salvas.right), ...doCodigo(padrao.columnPinning.right)],
    };
  }

  return { sorting, columnOrder, columnSizing, columnVisibility, columnPinning };
}

/** O padrão contra o qual o layout é normalizado. */
export interface PadraoLayout {
  /** Ids das colunas folha na ordem das `columns`. */
  ids: string[];
  /** `initialColumnVisibility`. */
  visibilidade: VisibilityState;
  /** `initialState.columnPinning`, já limpo. */
  fixas: ColumnPinningState;
}

/**
 * Monta o JSON entregue ao `onLayoutChange`, sempre com as mesmas chaves e
 * só com o que difere do padrão: ordem igual à das `columns` vira `[]` e
 * coluna com a visibilidade padrão fica de fora. Assim "mudou e desfez" dá
 * o mesmo JSON de antes (e não grava), e coluna nova num JSON antigo cai no
 * padrão.
 */
export function layoutDoEstado(e: EstadoLayout, padrao: PadraoLayout): LayoutTabela {
  const larguras: Record<string, number> = {};
  for (const id of Object.keys(e.columnSizing).sort()) {
    const valor = e.columnSizing[id];
    if (typeof valor === "number") larguras[id] = Math.round(valor);
  }

  const colunasVisiveis: Record<string, boolean> = {};
  for (const id of Object.keys(e.columnVisibility).sort()) {
    const visivel = e.columnVisibility[id] !== false;
    const visivelPadrao = padrao.visibilidade[id] !== false;
    if (visivel !== visivelPadrao) colunasVisiveis[id] = visivel;
  }

  const ordem = e.columnOrder.filter((id) => padrao.ids.includes(id));
  const ordemPadrao = padrao.ids.slice(0, ordem.length);
  const ehPadrao = ordem.every((id, i) => id === ordemPadrao[i]);

  const layout: LayoutTabela = {
    versao: 1,
    ordenacao: e.sorting.map(({ id, desc }) => ({ id, desc })),
    ordemColunas: ehPadrao ? [] : ordem,
    larguras,
    colunasVisiveis,
  };
  const fixas = { left: [...(e.columnPinning.left ?? [])], right: [...(e.columnPinning.right ?? [])] };
  const fixasPadrao = { left: padrao.fixas.left ?? [], right: padrao.fixas.right ?? [] };
  if (serializar(fixas) !== serializar(fixasPadrao)) layout.colunasFixas = fixas;
  return layout;
}

/** JSON.stringify que não lança (objeto circular, BigInt…). */
export function serializar(valor: unknown): string | null {
  try {
    return JSON.stringify(valor) ?? null;
  } catch {
    return null;
  }
}
