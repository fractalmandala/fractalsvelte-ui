import { createPopupController } from '../../internal/controller.svelte.js';
import PopoverArrow, { type PopoverArrowProps } from './PopoverArrow.svelte';
import PopoverClose, { type PopoverCloseProps } from './PopoverClose.svelte';
import PopoverContent, { type PopoverContentProps } from './PopoverContent.svelte';
import PopoverOverlay, { type PopoverOverlayProps } from './PopoverOverlay.svelte';
import PopoverPortal, { type PopoverPortalProps } from './PopoverPortal.svelte';
import PopoverRoot, { type PopoverRootProps } from './PopoverRoot.svelte';
import PopoverTrigger, { type PopoverTriggerProps } from './PopoverTrigger.svelte';

export const Popover = {
	Root: PopoverRoot,
	Trigger: PopoverTrigger,
	Portal: PopoverPortal,
	Overlay: PopoverOverlay,
	Content: PopoverContent,
	Arrow: PopoverArrow,
	Close: PopoverClose
} as const;

export const createPopoverController = createPopupController;

export type {
	PopoverArrowProps,
	PopoverCloseProps,
	PopoverContentProps,
	PopoverOverlayProps,
	PopoverPortalProps,
	PopoverRootProps,
	PopoverTriggerProps
};
