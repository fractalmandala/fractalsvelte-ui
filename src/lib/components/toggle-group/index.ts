import ToggleGroupItem, { type ToggleGroupItemProps } from './ToggleGroupItem.svelte';
import ToggleGroupRoot, { type ToggleGroupRootProps } from './ToggleGroupRoot.svelte';

export const ToggleGroup = {
	Root: ToggleGroupRoot,
	Item: ToggleGroupItem
} as const;

export type { ToggleGroupItemProps, ToggleGroupRootProps };
