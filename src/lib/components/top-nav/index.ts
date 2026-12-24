import TopNavLink, { type TopNavLinkProps } from './TopNavLink.svelte';
import TopNavRoot, { type TopNavRootProps } from './TopNavRoot.svelte';

export const TopNav = {
	Root: TopNavRoot,
	Link: TopNavLink
} as const;

export type { TopNavLinkProps, TopNavRootProps };

export { TOP_NAV_VARIANTS, type TopNavVariant } from './top-nav-tokens.js';
