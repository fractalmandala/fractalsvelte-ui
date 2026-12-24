import SegmentedControlRoot, { type SegmentedControlRootProps } from './SegmentedControlRoot.svelte';
import SegmentedControlItem, { type SegmentedControlItemProps } from './SegmentedControlItem.svelte';

export const SegmentedControl = {
	Root: SegmentedControlRoot,
	Item: SegmentedControlItem
} as const;

export type { SegmentedControlRootProps, SegmentedControlItemProps };
