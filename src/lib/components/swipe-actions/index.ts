import SwipeActionsRoot, { type SwipeActionsRootProps } from './SwipeActionsRoot.svelte';
import SwipeActionsRow, { type SwipeActionsRowProps } from './SwipeActionsRow.svelte';

export const SwipeActions = {
	Root: SwipeActionsRoot,
	Row: SwipeActionsRow
} as const;

export type { SwipeActionsRootProps, SwipeActionsRowProps };

export {
	SWIPE_ACTION_SIDES,
	SWIPE_ACTION_TONES,
	SWIPE_DEFAULT_THRESHOLD,
	SWIPE_FULL_RATIO,
	SWIPE_RUBBER_FACTOR,
	SWIPE_RUBBER_LIMIT,
	SWIPE_VARIANT,
	swipeClamp,
	swipeOpposite,
	swipeRubber,
	type SwipeAction,
	type SwipeActionSide,
	type SwipeActionTone,
	type SwipeReveal
} from './swipe-actions-tokens.js';
