import GridCell, { type GridCellProps, type GridCellSpan } from './GridCell.svelte';
import GridRoot, { type GridCols, type GridRootProps } from './GridRoot.svelte';

export const Grid = {
	Root: GridRoot,
	Cell: GridCell
} as const;

export type { GridCellProps, GridCellSpan, GridCols, GridRootProps };
