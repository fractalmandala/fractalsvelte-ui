import BottomNavItem, { type BottomNavItemProps } from './BottomNavItem.svelte';
import BottomNavRoot, { type BottomNavRootProps } from './BottomNavRoot.svelte';

export const BottomNav = {
	Root: BottomNavRoot,
	Item: BottomNavItem
} as const;

export type { BottomNavItemProps, BottomNavRootProps };

export {
	BOTTOM_NAV_BADGE_TONES,
	BOTTOM_NAV_DISTRIBUTIONS,
	type BottomNavBadgeTone,
	type BottomNavDistribution
} from './bottom-nav-tokens.js';
