import RatingGroupItem, { type RatingGroupItemProps } from './RatingGroupItem.svelte';
import RatingGroupRoot, { type RatingGroupRootProps } from './RatingGroupRoot.svelte';

export const RatingGroup = {
	Root: RatingGroupRoot,
	Item: RatingGroupItem
} as const;

export type { RatingGroupItemProps, RatingGroupRootProps };
