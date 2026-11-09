import * as React from "react";
import {
  layoutDoEstado,
  serializar,
  type EstadoLayout,
  type LayoutTabela,
  type PadraoLayout,
} from "./layout";

/**
 * Callback do layout: `(layout, "salvar")` para gravar o layout, ou
 * `(null, "delete")` quando o usuário clica em "Formato padrão" — apague
 * o registro gravado; a tabela já voltou aos valores definidos no código.
 */
export type OnLayoutChange = (
  ...args: [layout: LayoutTabela, acao: "salvar"] | [layout: null, acao: "delete"]
) => void | Promise<unknown>;

interface Opcoes {
  /** Estado atual (ordenação, ordem, larguras, visibilidade). */
  estado: EstadoLayout;
  aplicarEstado: (estado: EstadoLayout) => void;
  /** JSON salvo recebido por prop (não confiável: passa por `calcular`). */
  layoutSalvo: unknown;
  /** Valida o JSON salvo e devolve o estado (ver `estadoDoLayout`). */
  calcular: (bruto: unknown) => EstadoLayout;
  /** Estado com os valores definidos no código (sem layout salvo). */
  estadoPadrao: EstadoLayout;
  /** Ordem e visibilidade padrão: o JSON só guarda o que difere disto. */
  padrao: PadraoLayout;
  onLayoutChange?: OnLayoutChange;
  atrasoMs: number;
}

interface Retorno {
  /**
   * Volta a tabela aos valores do código, cancela a gravação que estava
   * esperando e chama `onLayoutChange(null, "delete")`.
   */
  restaurarPadrao: () => void;
  /** O layout atual já é o do código (não há o que restaurar). */
  estaNoPadrao: boolean;
}

/** Chama o callback sem deixar um erro dele (síncrono ou Promise) quebrar a tabela. */
function chamarComSeguranca(chamar: () => void | Promise<unknown>, oQue: string): void {
  const avisarErro = (erro: unknown) =>
    console.error(`[DataTable] Falha ao ${oQue} o layout da tabela:`, erro);
  try {
    const resultado = chamar();
    if (resultado && typeof (resultado as Promise<unknown>).then === "function") {
      (resultado as Promise<unknown>).then(undefined, avisarErro);
    }
  } catch (erro) {
    avisarErro(erro);
  }
}

/**
 * Salvamento automático do layout com espera (debounce): cada mudança
 * reinicia a contagem, e o `onLayoutChange` só é chamado depois de
 * `atrasoMs` sem nenhuma mudança. Garantias:
 *
 *  - não chama ao montar nem quando o layout volta a ser igual ao último
 *    salvo (mudou e desfez dentro do prazo = nada a gravar);
 *  - ao desmontar (navegação no app) ou ao fechar a aba (`pagehide`), grava
 *    na hora o que estava esperando, para não perder a última mudança;
 *  - erro no callback (síncrono ou Promise rejeitada) vai para o
 *    console.error e não quebra a tabela;
 *  - o callback pode ser uma função nova a cada render (arrow inline): a
 *    contagem não reinicia por isso.
 *
 * "Formato padrão" (`restaurarPadrao`) volta ao estado do código sem
 * disparar uma gravação: só o `onLayoutChange(null, "delete")`.
 *
 * O `layoutSalvo` é lido na montagem. Se ele chegar depois (busca assíncrona
 * no cliente), é aplicado uma única vez, e só se o usuário ainda não mexeu
 * em nada — assim uma resposta atrasada do servidor nunca desfaz uma
 * mudança recente. Para forçar outro layout, troque a `key` do componente.
 */
export function useLayoutSalvo({
  estado,
  aplicarEstado,
  layoutSalvo,
  calcular,
  estadoPadrao,
  padrao,
  onLayoutChange,
  atrasoMs,
}: Opcoes): Retorno {
  const layoutAtual = layoutDoEstado(estado, padrao);
  const serialAtual = serializar(layoutAtual);
  const serialPadrao = serializar(layoutDoEstado(estadoPadrao, padrao));

  // Valores do primeiro render: são a base "já salva".
  const ultimoSalvoRef = React.useRef(serialAtual);
  const serialInicialRef = React.useRef(serialAtual);
  const pendenteRef = React.useRef<LayoutTabela | null>(null);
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

  // Só usa refs: a versão do primeiro render serve para sempre.
  function gravarPendente(): void {
    const layout = pendenteRef.current;
    if (!layout) return;
    pendenteRef.current = null;
    ultimoSalvoRef.current = serializar(layout);
    const callback = callbackRef.current;
    if (!callback) return;
    chamarComSeguranca(() => callback(layout, "salvar"), "salvar");
  }

  function restaurarPadrao(): void {
    // Cancela o que estava esperando: depois de restaurar, nada a gravar.
    pendenteRef.current = null;
    // Um layoutSalvo que ainda chegue depois não deve desfazer a restauração.
    jaAplicouRef.current = true;
    // O estado do código passa a ser a base: aplicá-lo não dispara gravação.
    ultimoSalvoRef.current = serialPadrao;
    aplicarRef.current(estadoPadrao);
    const callback = callbackRef.current;
    if (callback) chamarComSeguranca(() => callback(null, "delete"), "apagar");
  }

  // Layout que chegou depois da montagem (ex.: buscado no cliente).
  React.useEffect(() => {
    if (jaAplicouRef.current || layoutSalvo == null) return;
    jaAplicouRef.current = true;
    const usuarioMexeu =
      pendenteRef.current !== null || ultimoSalvoRef.current !== serialInicialRef.current;
    if (usuarioMexeu) return;
    const novo = calcularRef.current(layoutSalvo);
    // O que veio do banco já está salvo: aplicá-lo não dispara gravação.
    ultimoSalvoRef.current = serializar(layoutDoEstado(novo, padraoRef.current));
    aplicarRef.current(novo);
  }, [layoutSalvo]);

  // Debounce: a cada mudança, cancela o timer anterior e agenda outro.
  React.useEffect(() => {
    if (!onLayoutChange || serialAtual === null) return;
    if (serialAtual === ultimoSalvoRef.current) {
      pendenteRef.current = null;
      return;
    }
    pendenteRef.current = layoutAtual;
    const timer = window.setTimeout(gravarPendente, atrasoMs);
    return () => window.clearTimeout(timer);
    // `layoutAtual` muda junto com `serialAtual`; o callback é lido por ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialAtual, atrasoMs, onLayoutChange !== undefined]);

  // Saída da tela ou da aba: grava o que estava esperando.
  React.useEffect(() => {
    window.addEventListener("pagehide", gravarPendente);
    return () => {
      window.removeEventListener("pagehide", gravarPendente);
      gravarPendente();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { restaurarPadrao, estaNoPadrao: serialAtual === serialPadrao };
}
