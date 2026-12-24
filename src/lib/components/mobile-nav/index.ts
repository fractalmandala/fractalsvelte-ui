import MobileNavLink, { type MobileNavLinkProps } from './MobileNavLink.svelte';
import MobileNavPanel, { type MobileNavPanelProps } from './MobileNavPanel.svelte';
import MobileNavRoot, { type MobileNavRootProps } from './MobileNavRoot.svelte';
import MobileNavTrigger, { type MobileNavTriggerProps } from './MobileNavTrigger.svelte';
import { createPopupController } from '../../internal/controller.svelte.js';

export const MobileNav = {
	Root: MobileNavRoot,
	Trigger: MobileNavTrigger,
	Panel: MobileNavPanel,
	Link: MobileNavLink
} as const;

export const createMobileNavController = createPopupController;

export type { MobileNavLinkProps, MobileNavPanelProps, MobileNavRootProps, MobileNavTriggerProps };

export {
	MOBILE_NAV_SIDES,
	type MobileNavSide
} from './mobile-nav-tokens.js';
