import NavigationMenuContent, {
	type NavigationMenuContentProps
} from './NavigationMenuContent.svelte';
import NavigationMenuIndicator, {
	type NavigationMenuIndicatorProps
} from './NavigationMenuIndicator.svelte';
import NavigationMenuItem, { type NavigationMenuItemProps } from './NavigationMenuItem.svelte';
import NavigationMenuLink, { type NavigationMenuLinkProps } from './NavigationMenuLink.svelte';
import NavigationMenuList, { type NavigationMenuListProps } from './NavigationMenuList.svelte';
import NavigationMenuRoot, { type NavigationMenuRootProps } from './NavigationMenuRoot.svelte';
import NavigationMenuSub, { type NavigationMenuSubProps } from './NavigationMenuSub.svelte';
import NavigationMenuTrigger, {
	type NavigationMenuTriggerProps
} from './NavigationMenuTrigger.svelte';
import NavigationMenuViewport, {
	type NavigationMenuViewportProps
} from './NavigationMenuViewport.svelte';

export const NavigationMenu = {
	Root: NavigationMenuRoot,
	Sub: NavigationMenuSub,
	List: NavigationMenuList,
	Item: NavigationMenuItem,
	Trigger: NavigationMenuTrigger,
	Content: NavigationMenuContent,
	Link: NavigationMenuLink,
	Viewport: NavigationMenuViewport,
	Indicator: NavigationMenuIndicator
} as const;

export type {
	NavigationMenuContentProps,
	NavigationMenuIndicatorProps,
	NavigationMenuItemProps,
	NavigationMenuLinkProps,
	NavigationMenuListProps,
	NavigationMenuRootProps,
	NavigationMenuSubProps,
	NavigationMenuTriggerProps,
	NavigationMenuViewportProps
};
