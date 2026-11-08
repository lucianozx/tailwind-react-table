import * as React from 'react';
import { RowData, ColumnDef, SortingState, VisibilityState } from '@tanstack/react-table';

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
}
declare function DataTable<TData extends RowData, TValue>({ columns, data, getRowId, onRowClick, rowClassName, initialSorting, initialColumnVisibility, initialPageSize, pageSizeOptions, enableGlobalFilter, enableColumnVisibility, searchPlaceholder, emptyMessage, toolbarActions, filtros, rodapeTotais, cores, className, }: DataTableProps<TData, TValue>): React.JSX.Element;

export { CORES_PADRAO, type CoresTabela, DataTable, type DataTableProps };
