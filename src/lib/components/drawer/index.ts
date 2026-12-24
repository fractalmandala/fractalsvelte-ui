import { createPopupController } from '../../internal/controller.svelte.js';
import DialogBody, { type DialogBodyProps } from '../dialog/DialogBody.svelte';
import DialogClose, { type DialogCloseProps } from '../dialog/DialogClose.svelte';
import DialogDescription, {
	type DialogDescriptionProps
} from '../dialog/DialogDescription.svelte';
import DialogFooter, { type DialogFooterProps } from '../dialog/DialogFooter.svelte';
import DialogHeader, { type DialogHeaderProps } from '../dialog/DialogHeader.svelte';
import DialogOverlay, { type DialogOverlayProps } from '../dialog/DialogOverlay.svelte';
import DialogPortal, { type DialogPortalProps } from '../dialog/DialogPortal.svelte';
import DialogTitle, { type DialogTitleProps } from '../dialog/DialogTitle.svelte';
import DialogTrigger, { type DialogTriggerProps } from '../dialog/DialogTrigger.svelte';
import DrawerContent, { type DrawerContentProps } from './DrawerContent.svelte';
import DrawerRoot, { type DrawerRootProps } from './DrawerRoot.svelte';

export const Drawer = {
	Root: DrawerRoot,
	Trigger: DialogTrigger,
	Portal: DialogPortal,
	Overlay: DialogOverlay,
	Content: DrawerContent,
	Header: DialogHeader,
	Title: DialogTitle,
	Description: DialogDescription,
	Body: DialogBody,
	Footer: DialogFooter,
	Close: DialogClose
} as const;

export const createDrawerController = createPopupController;

export {
	DRAWER_SIDES,
	defaultDrawerSide,
	type DrawerSide
} from './drawer-tokens.js';

export type DrawerTriggerProps = DialogTriggerProps;
export type DrawerPortalProps = DialogPortalProps;
export type DrawerOverlayProps = DialogOverlayProps;
export type DrawerHeaderProps = DialogHeaderProps;
export type DrawerTitleProps = DialogTitleProps;
export type DrawerDescriptionProps = DialogDescriptionProps;
export type DrawerBodyProps = DialogBodyProps;
export type DrawerFooterProps = DialogFooterProps;
export type DrawerCloseProps = DialogCloseProps;

export type { DrawerContentProps, DrawerRootProps };
