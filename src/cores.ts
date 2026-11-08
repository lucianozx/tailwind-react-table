import type { CSSProperties } from "react";

/**
 * Cores da tabela. Cada uma aceita qualquer valor de cor do CSS: hex
 * (`#123F36`), `rgb()`, `oklch()` ou uma variável do seu tema
 * (`var(--primary)`) — esta última faz a tabela seguir o claro/escuro do
 * projeto sozinha.
 */
export interface CoresTabela {
  /** Destaque: seta de ordenação, foco, contador, links do menu. */
  primaria: string;
  /** Fundo da tabela, da busca e dos menus. */
  fundo: string;
  /** Fundo do cabeçalho, do rodapé de totais e da linha sob o mouse. */
  fundoCabecalho: string;
  /** Bordas e divisórias. */
  borda: string;
  /** Texto (as variações mais claras saem desta cor com transparência). */
  texto: string;
}

/** Padrão: tons do verde #123F36. */
export const CORES_PADRAO: CoresTabela = {
  primaria: "#123F36",
  fundo: "#FFFFFF",
  fundoCabecalho: "#EEF4F2",
  borda: "#D5E1DD",
  texto: "#1A2C28",
};

/**
 * As cores viram variáveis CSS (`--trt-*`) no elemento raiz da tabela; as
 * classes do componente leem essas variáveis. Assim cada tabela pode ter as
 * suas cores sem mexer no CSS do projeto.
 */
export function variaveisDeCor(cores?: Partial<CoresTabela>): CSSProperties {
  const c = { ...CORES_PADRAO, ...cores };
  return {
    "--trt-primaria": c.primaria,
    "--trt-fundo": c.fundo,
    "--trt-fundo-cabecalho": c.fundoCabecalho,
    "--trt-borda": c.borda,
    "--trt-texto": c.texto,
  } as CSSProperties;
}
