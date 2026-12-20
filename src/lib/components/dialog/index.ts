import { createPopupController } from '../../internal/controller.svelte.js';
import DialogBody, { type DialogBodyProps } from './DialogBody.svelte';
import DialogClose, { type DialogCloseProps } from './DialogClose.svelte';
import DialogContent, { type DialogContentProps } from './DialogContent.svelte';
import DialogDescription, { type DialogDescriptionProps } from './DialogDescription.svelte';
import DialogFooter, { type DialogFooterProps } from './DialogFooter.svelte';
import DialogHeader, { type DialogHeaderProps } from './DialogHeader.svelte';
import DialogOverlay, { type DialogOverlayProps } from './DialogOverlay.svelte';
import DialogPortal, { type DialogPortalProps } from './DialogPortal.svelte';
import DialogRoot, { type DialogRootProps } from './DialogRoot.svelte';
import DialogTitle, { type DialogTitleProps } from './DialogTitle.svelte';
import DialogTrigger, { type DialogTriggerProps } from './DialogTrigger.svelte';

export const Dialog = {
	Root: DialogRoot,
	Trigger: DialogTrigger,
	Portal: DialogPortal,
	Overlay: DialogOverlay,
	Content: DialogContent,
	Header: DialogHeader,
	Title: DialogTitle,
	Description: DialogDescription,
	Body: DialogBody,
	Footer: DialogFooter,
	Close: DialogClose
} as const;

export const createDialogController = createPopupController;

export type {
	DialogBodyProps,
	DialogCloseProps,
	DialogContentProps,
	DialogDescriptionProps,
	DialogFooterProps,
	DialogHeaderProps,
	DialogOverlayProps,
	DialogPortalProps,
	DialogRootProps,
	DialogTitleProps,
	DialogTriggerProps
};
