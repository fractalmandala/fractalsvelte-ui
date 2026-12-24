import TableBody, { type TableBodyProps } from './TableBody.svelte';
import TableCaption, { type TableCaptionProps } from './TableCaption.svelte';
import TableCell, { type TableCellProps } from './TableCell.svelte';
import TableHead, { type TableHeadProps } from './TableHead.svelte';
import TableRoot, { type TableRootProps } from './TableRoot.svelte';
import TableRow, { type TableRowProps } from './TableRow.svelte';

export const Table = {
	Root: TableRoot,
	Caption: TableCaption,
	Head: TableHead,
	Body: TableBody,
	Row: TableRow,
	Cell: TableCell
} as const;

export type {
	TableBodyProps,
	TableCaptionProps,
	TableCellProps,
	TableHeadProps,
	TableRootProps,
	TableRowProps
};
