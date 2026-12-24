import type { ClassValue } from 'svelte/elements';
import type { Align } from '../../tokens.js';

export type DataTableRowData = Record<string, unknown>;

export interface DataTableColumn {
	id: string;
	header: string;
	accessor?: (row: DataTableRowData) => unknown;
	sortValue?: (row: DataTableRowData) => string | number | null | undefined;
	filterValue?: (row: DataTableRowData) => string;
	align?: Align;
	numeric?: boolean;
	sortable?: boolean;
	hidden?: boolean;
	headerClass?: ClassValue;
	cellClass?: ClassValue;
}

export const DATA_TABLE_SORT_DIRECTIONS = ['ascending', 'descending', 'none'] as const;
export type DataTableSortDirection = (typeof DATA_TABLE_SORT_DIRECTIONS)[number];

export interface DataTableSortState {
	column: string;
	direction: 'ascending' | 'descending';
}

export const DATA_TABLE_SELECTION_MODES = ['none', 'single', 'multiple'] as const;
export type DataTableSelectionMode = (typeof DATA_TABLE_SELECTION_MODES)[number];

export const DATA_TABLE_PAGE_SIZES = [5, 10, 20, 50] as const;

export const DATA_TABLE_ALIGNMENTS: readonly Align[] = ['start', 'center', 'end'];

const SORT_CYCLE: Record<DataTableSortDirection, DataTableSortDirection> = {
	ascending: 'descending',
	descending: 'none',
	none: 'ascending'
};

export function nextSortDirection(direction: DataTableSortDirection): DataTableSortDirection {
	return SORT_CYCLE[direction];
}

export function sortDirectionLabel(direction: DataTableSortDirection): string {
	if (direction === 'ascending') return 'ascending';
	if (direction === 'descending') return 'descending';
	return 'unsorted';
}

export function dataTableAlignClasses(align: Align): string[] {
	if (align === 'center') return ['ta-c'];
	if (align === 'end') return ['ta-r'];
	return [];
}

export function dataTableHeaderClasses(align: Align): string[] {
	if (align === 'center') return ['row', 'ycenter', 'xcenter', 'ta-c'];
	if (align === 'end') return ['row', 'ycenter', 'xright', 'ta-r'];
	return ['row', 'ycenter', 'xleft', 'ta-l'];
}

export function readCellValue(row: DataTableRowData, column: DataTableColumn): unknown {
	if (column.accessor) return column.accessor(row);
	return row[column.id];
}

export function cellToText(value: unknown): string {
	if (value === null || value === undefined) return '';
	if (typeof value === 'string') return value;
	if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '';
	if (typeof value === 'boolean') return value ? 'Yes' : 'No';
	if (typeof Date !== 'undefined' && value instanceof Date) return value.toLocaleDateString();
	if (typeof value === 'object') {
		const named = value as { label?: string; name?: string; value?: unknown };
		if (typeof named.label === 'string') return named.label;
		if (typeof named.name === 'string') return named.name;
		if (named.value !== undefined && named.value !== null) return cellToText(named.value);
	}
	return String(value);
}

export function cellSortValue(row: DataTableRowData, column: DataTableColumn): string | number {
	const raw = column.sortValue ? column.sortValue(row) : readCellValue(row, column);
	if (typeof raw === 'number' || typeof raw === 'string') return raw;
	if (typeof Date !== 'undefined' && raw instanceof Date) return raw.getTime();
	if (typeof raw === 'boolean') return raw ? 1 : 0;
	return cellToText(raw);
}

export function cellFilterText(row: DataTableRowData, column: DataTableColumn): string {
	if (column.filterValue) return column.filterValue(row);
	return cellToText(readCellValue(row, column));
}

export function compareCellValues(a: string | number, b: string | number): number {
	if (typeof a === 'number' && typeof b === 'number') {
		if (a === b) return 0;
		if (Number.isNaN(a) && Number.isNaN(b)) return 0;
		if (Number.isNaN(a)) return 1;
		if (Number.isNaN(b)) return -1;
		return a < b ? -1 : 1;
	}
	return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

export function sortDataTableRows(
	rows: DataTableRowData[],
	columns: DataTableColumn[],
	sort: DataTableSortState | null
): DataTableRowData[] {
	if (!sort) return rows;
	const column = columns.find((candidate) => candidate.id === sort.column);
	if (!column) return rows;
	const factor = sort.direction === 'descending' ? -1 : 1;
	return [...rows].sort((left, right) => {
		const result = compareCellValues(cellSortValue(left, column), cellSortValue(right, column));
		if (result !== 0) return result * factor;
		return rows.indexOf(left) - rows.indexOf(right);
	});
}

export function filterDataTableRows(
	rows: DataTableRowData[],
	columns: DataTableColumn[],
	query: string,
	predicate: ((row: DataTableRowData, query: string) => boolean) | null
): DataTableRowData[] {
	const needle = query.trim().toLowerCase();
	if (!needle && !predicate) return rows;
	return rows.filter((row) => {
		if (predicate) return predicate(row, query);
		return columns.some((column) =>
			cellFilterText(row, column).toLowerCase().includes(needle)
		);
	});
}

export function paginateDataTableRows(
	rows: DataTableRowData[],
	page: number,
	pageSize: number,
	enabled: boolean
): DataTableRowData[] {
	if (!enabled || pageSize <= 0) return rows;
	const start = (Math.max(1, page) - 1) * pageSize;
	return rows.slice(start, start + pageSize);
}

export function resolveDataTableRowId(
	row: DataTableRowData,
	rowId: string | ((row: DataTableRowData) => string),
	index: number
): string {
	if (typeof rowId === 'function') return rowId(row);
	const raw = row[rowId];
	if (typeof raw === 'string' && raw) return raw;
	if (typeof raw === 'number') return String(raw);
	return `row-${index}`;
}

export function dataTablePageCount(total: number, pageSize: number, enabled: boolean): number {
	if (!enabled || pageSize <= 0) return 1;
	return Math.max(1, Math.ceil(total / pageSize));
}

export function dataTableRangeLabel(
	page: number,
	pageSize: number,
	total: number,
	enabled: boolean
): string {
	if (total === 0) return 'No rows';
	if (!enabled || pageSize <= 0) return `${total} ${total === 1 ? 'row' : 'rows'}`;
	const start = (page - 1) * pageSize + 1;
	const end = Math.min(total, page * pageSize);
	return `${start}\u2013${end} of ${total} ${total === 1 ? 'row' : 'rows'}`;
}
