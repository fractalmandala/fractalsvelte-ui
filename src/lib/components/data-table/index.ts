import DataTableCell, { type DataTableCellProps, type DataTableCellState } from './DataTableCell.svelte';
import DataTableColumnHeader, {
	type DataTableColumnHeaderProps,
	type DataTableColumnHeaderState
} from './DataTableColumnHeader.svelte';
import DataTableEmpty, { type DataTableEmptyProps } from './DataTableEmpty.svelte';
import DataTablePagination, { type DataTablePaginationProps } from './DataTablePagination.svelte';
import DataTableRoot, { type DataTableEmptyContext, type DataTableRootProps } from './DataTableRoot.svelte';
import DataTableRow, { type DataTableRowProps } from './DataTableRow.svelte';
import DataTableToolbar, { type DataTableToolbarProps } from './DataTableToolbar.svelte';

export const DataTable = {
	Root: DataTableRoot,
	ColumnHeader: DataTableColumnHeader,
	Row: DataTableRow,
	Cell: DataTableCell,
	Toolbar: DataTableToolbar,
	Pagination: DataTablePagination,
	Empty: DataTableEmpty
} as const;

export type {
	DataTableCellProps,
	DataTableCellState,
	DataTableColumnHeaderProps,
	DataTableColumnHeaderState,
	DataTableEmptyContext,
	DataTableEmptyProps,
	DataTablePaginationProps,
	DataTableRootProps,
	DataTableRowProps,
	DataTableToolbarProps
};

export type { DataTableHeaderMove, DataTableVisibleSelection } from './context.js';

export {
	DATA_TABLE_ALIGNMENTS,
	DATA_TABLE_PAGE_SIZES,
	DATA_TABLE_SELECTION_MODES,
	DATA_TABLE_SORT_DIRECTIONS,
	cellFilterText,
	cellSortValue,
	cellToText,
	dataTableAlignClasses,
	dataTableHeaderClasses,
	dataTablePageCount,
	dataTableRangeLabel,
	filterDataTableRows,
	nextSortDirection,
	paginateDataTableRows,
	readCellValue,
	resolveDataTableRowId,
	sortDataTableRows,
	sortDirectionLabel,
	type DataTableColumn,
	type DataTableRowData,
	type DataTableSelectionMode,
	type DataTableSortDirection,
	type DataTableSortState
} from './data-table-tokens.js';
