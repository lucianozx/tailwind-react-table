import * as React from 'react';
import { RowData, ColumnDef, SortingState, VisibilityState, ColumnPinningState } from '@tanstack/react-table';

/**
 * Cores da tabela. Cada uma aceita qualquer valor de cor do CSS: hex
 * (`#123F36`), `rgb()`, `oklch()` ou uma variável do seu tema
 * (`var(--primary)`) — esta última faz a tabela seguir o claro/escuro do
 * projeto sozinha.
 */
interface CoresTabela {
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
declare const CORES_PADRAO: CoresTabela;

/**
 * Layout da tabela que o usuário montou: ordenação, ordem, largura e
 * visibilidade das colunas. É o JSON que `onLayoutChange` entrega para ser
 * gravado e que volta em `layoutSalvo`.
 */
interface LayoutTabela {
    /** Versão do formato, para migrar no futuro sem quebrar o que está salvo. */
    versao: 1;
    /** Colunas ordenadas, na ordem de prioridade. */
    ordenacao: {
        id: string;
        desc: boolean;
    }[];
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
    colunasFixas?: {
        left: string[];
        right: string[];
    };
}

/**
 * Callback do layout: `(layout, "salvar")` para gravar o layout, ou
 * `(null, "delete")` quando o usuário clica em "Formato padrão" — apague
 * o registro gravado; a tabela já voltou aos valores definidos no código.
 */
type OnLayoutChange = (...args: [layout: LayoutTabela, acao: "salvar"] | [layout: null, acao: "delete"]) => void | Promise<unknown>;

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
        /**
         * `false` tira a coluna do menu Colunas (nome do Material React Table).
         * O usuário não a oculta nem a fixa/solta: ela fica como o código definiu
         * (`initialColumnVisibility`, `initialState.columnPinning`), mesmo que um
         * layout salvo diga outra coisa. Útil para a coluna de ações. Padrão: `true`.
         */
        visibleInShowHideMenu?: boolean;
    }
}
interface DataTableProps<TData extends RowData, TValue> {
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
    /**
     * Caixas de marcação para selecionar linhas. A caixa do cabeçalho marca ou
     * desmarca todas as linhas **visíveis** (as da página atual, já filtradas).
     * A seleção continua ao trocar de página ou de busca. Aceita uma função
     * para liberar só algumas linhas (as outras ficam com a caixa desativada).
     * Padrão: `false`.
     */
    enableRowSelection?: boolean | ((linha: TData) => boolean);
    /** Chamado a cada mudança na seleção, com todas as linhas selecionadas. */
    onSelecaoChange?: (linhas: TData[]) => void;
    /**
     * Redimensionar colunas arrastando a borda direita do cabeçalho (ou com as
     * setas ←/→ do teclado na alça). Duplo clique na alça volta ao `size`
     * original. Padrão: `false`.
     */
    enableColumnResizing?: boolean;
    /**
     * Reordenar colunas arrastando a alça (⋮⋮) do cabeçalho, ou com as setas
     * ←/→ do teclado com a alça em foco. O menu de colunas ganha "Restaurar
     * ordem". Padrão: `false`.
     */
    enableColumnOrdering?: boolean;
    /**
     * Layout salvo (o JSON que o `onLayoutChange` entregou antes), para abrir
     * a tabela como o usuário deixou. É validado: coluna que não existe mais é
     * ignorada, coluna nova e valor inválido ficam com o padrão. Lido na
     * montagem; se chegar depois (busca no cliente), é aplicado uma vez, desde
     * que o usuário ainda não tenha mexido. Para trocar depois, mude a `key`.
     */
    layoutSalvo?: LayoutTabela | Record<string, unknown> | null;
    /**
     * Gravação do layout (ordenação, ordem, larguras, colunas visíveis e
     * fixas). Recebe dois parâmetros:
     *
     *  - `(layout, "salvar")`: depois de `atrasoLayoutMs` sem nenhuma mudança
     *    (e na hora, ao sair da tela ou fechar a aba) — grave o layout;
     *  - `(null, "delete")`: o usuário clicou em "Formato padrão" — apague
     *    o registro gravado. A tabela já voltou aos valores do código.
     *
     * Com esta prop, a barra ganha o botão "Formato padrão" antes do menu
     * de colunas. Pode devolver Promise; erro vai para o console e não quebra
     * a tabela.
     */
    onLayoutChange?: OnLayoutChange;
    /** Espera, em ms, sem mudanças antes de chamar `onLayoutChange`. Padrão: 3000. */
    atrasoLayoutMs?: number;
    /**
     * Deixa o usuário fixar e soltar colunas pelo menu Colunas (botões ⇤ e ⇥).
     * Colunas fixas não rolam na horizontal. Para fixar só pelo código, sem os
     * botões, use apenas `initialState.columnPinning`. Para impedir uma coluna,
     * use `enablePinning: false` nela. Padrão: `false`.
     */
    enableColumnPinning?: boolean;
    /**
     * Estado inicial, no formato do Material React Table. Por enquanto:
     * `columnPinning: { left: ["nome"], right: ["action"] }`. Vale mesmo sem
     * `enableColumnPinning` (aí a fixação é só do código e o usuário não a
     * muda); ids de colunas que não existem são ignorados.
     */
    initialState?: {
        columnPinning?: ColumnPinningState;
    };
    /**
     * A última coluna visível e não fixa, na ordem da tela, fica com a sobra
     * de largura da tabela, como uma coluna com `meta.elastica`. Ela segue a
     * posição: se o usuário reordenar, ocultar, fixar ou soltar colunas, a
     * nova última passa a ser a elástica, e a que saiu do fim volta para a
     * largura dela. Enquanto é a última, não tem alça de largura e o mínimo
     * dela é o `size` do código. Soma-se às colunas com `meta.elastica` (as
     * elásticas dividem a sobra). Não entra no layout salvo. Padrão: `false`.
     */
    enableLastColumnElastic?: boolean;
    /** @deprecated Nome da v0.5.1; use `enableLastColumnElastic`. */
    ultimaColunaElastica?: boolean;
}
declare function DataTable<TData extends RowData, TValue>({ columns, data, getRowId, onRowClick, rowClassName, initialSorting, initialColumnVisibility, initialPageSize, pageSizeOptions, enableGlobalFilter, enableColumnVisibility, searchPlaceholder, emptyMessage, toolbarActions, filtros, rodapeTotais, cores, className, enableRowSelection, onSelecaoChange, enableColumnResizing, enableColumnOrdering, layoutSalvo, onLayoutChange, atrasoLayoutMs, enableColumnPinning, initialState, enableLastColumnElastic: lastColumnElasticProp, ultimaColunaElastica, }: DataTableProps<TData, TValue>): React.JSX.Element;

export { CORES_PADRAO, type CoresTabela, DataTable, type DataTableProps, type LayoutTabela, type OnLayoutChange };
