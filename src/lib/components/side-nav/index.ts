import SideNavGroup, { type SideNavGroupProps } from './SideNavGroup.svelte';
import SideNavGroupHeading, {
	type SideNavGroupHeadingProps
} from './SideNavGroupHeading.svelte';
import SideNavItem, { type SideNavItemProps } from './SideNavItem.svelte';
import SideNavRoot, { type SideNavRootProps } from './SideNavRoot.svelte';
import SideNavSeparator, { type SideNavSeparatorProps } from './SideNavSeparator.svelte';

export const SideNav = {
	Root: SideNavRoot,
	Item: SideNavItem,
	Group: SideNavGroup,
	GroupHeading: SideNavGroupHeading,
	Separator: SideNavSeparator
} as const;

export type {
	SideNavGroupHeadingProps,
	SideNavGroupProps,
	SideNavItemProps,
	SideNavRootProps,
	SideNavSeparatorProps
};

export {
	SIDE_NAV_SEPARATORS,
	type SideNavSeparatorSpacing
} from './side-nav-tokens.js';
