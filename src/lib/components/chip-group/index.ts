import ChipGroupChip, { type ChipGroupChipProps } from './ChipGroupChip.svelte';
import ChipGroupRoot, { type ChipGroupRootProps } from './ChipGroupRoot.svelte';

export const ChipGroup = {
	Root: ChipGroupRoot,
	Chip: ChipGroupChip
} as const;

export type { ChipGroupChipProps, ChipGroupRootProps };
export type { ChipMeta } from './context.js';
