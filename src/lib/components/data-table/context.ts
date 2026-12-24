import { createContext } from 'svelte';
import type {
	DataTableColumn,
	DataTableRowData,
	DataTableSelectionMode,
	DataTableSortDirection
} from './data-table-tokens.js';

export type DataTableHeaderMove = 'prev' | 'next' | 'first' | 'last';

export type DataTableVisibleSelection = 'none' | 'all' | 'some';

export interface DataTableHeaderEntry {
	columnId: string;
	node: () => HTMLElement | null;
}

export interface DataTableContextValue {
	columns: () => DataTableColumn[];
	visibleRows: () => DataTableRowData[];
	filteredCount: () => number;
	rowId: (row: DataTableRowData, index: number) => string;
	directionOf: (columnId: string) => DataTableSortDirection;
	cycleSort: (columnId: string) => void;
	registerHeader: (entry: DataTableHeaderEntry) => () => void;
	focusHeader: (columnId: string, move: DataTableHeaderMove) => void;
	selectionMode: () => DataTableSelectionMode;
	isSelected: (id: string) => boolean;
	toggleRow: (id: string) => void;
	setAllVisible: (next: boolean) => void;
	visibleSelection: () => DataTableVisibleSelection;
	rowClickSelects: () => boolean;
	emptyText: () => string;
	query: () => string;
	clearQuery: () => void;
	page: () => number;
	setPage: (next: number) => void;
	pageSize: () => number;
	paginated: () => boolean;
}

export const [getDataTableContext, setDataTableContext, hasDataTableContext] =
	createContext<DataTableContextValue>();

const FALLBACK_CONTEXT: DataTableContextValue = {
	columns: () => [],
	visibleRows: () => [],
	filteredCount: () => 0,
	rowId: (_row, index) => `row-${index}`,
	directionOf: () => 'none',
	cycleSort: () => undefined,
	registerHeader: () => () => undefined,
	focusHeader: () => undefined,
	selectionMode: () => 'none',
	isSelected: () => false,
	toggleRow: () => undefined,
	setAllVisible: () => undefined,
	visibleSelection: () => 'none',
	rowClickSelects: () => false,
	emptyText: () => 'No rows',
	query: () => '',
	clearQuery: () => undefined,
	page: () => 1,
	setPage: () => undefined,
	pageSize: () => 10,
	paginated: () => true
};

export function useDataTableContext(): DataTableContextValue {
	return hasDataTableContext() ? getDataTableContext() : FALLBACK_CONTEXT;
}
