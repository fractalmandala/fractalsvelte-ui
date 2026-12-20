import { Tooltip as BitsTooltip } from 'bits-ui';
import TooltipArrow, { type TooltipArrowProps } from './TooltipArrow.svelte';
import TooltipContent, { type TooltipContentProps } from './TooltipContent.svelte';
import TooltipPortal, { type TooltipPortalProps } from './TooltipPortal.svelte';
import TooltipProvider, { type TooltipProviderProps } from './TooltipProvider.svelte';
import TooltipRoot, { type TooltipRootProps } from './TooltipRoot.svelte';
import TooltipTrigger, { type TooltipTriggerProps } from './TooltipTrigger.svelte';

export const Tooltip = {
	Provider: TooltipProvider,
	Root: TooltipRoot,
	Trigger: TooltipTrigger,
	Portal: TooltipPortal,
	Content: TooltipContent,
	Arrow: TooltipArrow
} as const;

export const createTooltipTether = BitsTooltip.createTether;

export type {
	TooltipArrowProps,
	TooltipContentProps,
	TooltipPortalProps,
	TooltipProviderProps,
	TooltipRootProps,
	TooltipTriggerProps
};
