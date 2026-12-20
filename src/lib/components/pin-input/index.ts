import type {
	PinInputCell as PinInputCellState,
	PinInputRootSnippetProps
} from 'bits-ui';
import PinInputCell, { type PinInputCellProps } from './PinInputCell.svelte';
import PinInputRoot, { type PinInputRootProps } from './PinInputRoot.svelte';

export const PinInput = {
	Root: PinInputRoot,
	Cell: PinInputCell
} as const;

export type { PinInputCellProps, PinInputCellState, PinInputRootProps, PinInputRootSnippetProps };
