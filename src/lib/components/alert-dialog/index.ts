import { createPopupController } from '../../internal/controller.svelte.js';
import AlertDialogAction, { type AlertDialogActionProps } from './AlertDialogAction.svelte';
import AlertDialogBody, { type AlertDialogBodyProps } from './AlertDialogBody.svelte';
import AlertDialogCancel, { type AlertDialogCancelProps } from './AlertDialogCancel.svelte';
import AlertDialogContent, { type AlertDialogContentProps } from './AlertDialogContent.svelte';
import AlertDialogDescription, {
	type AlertDialogDescriptionProps
} from './AlertDialogDescription.svelte';
import AlertDialogFooter, { type AlertDialogFooterProps } from './AlertDialogFooter.svelte';
import AlertDialogHeader, { type AlertDialogHeaderProps } from './AlertDialogHeader.svelte';
import AlertDialogOverlay, { type AlertDialogOverlayProps } from './AlertDialogOverlay.svelte';
import AlertDialogPortal, { type AlertDialogPortalProps } from './AlertDialogPortal.svelte';
import AlertDialogRoot, { type AlertDialogRootProps } from './AlertDialogRoot.svelte';
import AlertDialogTitle, { type AlertDialogTitleProps } from './AlertDialogTitle.svelte';
import AlertDialogTrigger, { type AlertDialogTriggerProps } from './AlertDialogTrigger.svelte';

export const AlertDialog = {
	Root: AlertDialogRoot,
	Trigger: AlertDialogTrigger,
	Portal: AlertDialogPortal,
	Overlay: AlertDialogOverlay,
	Content: AlertDialogContent,
	Header: AlertDialogHeader,
	Title: AlertDialogTitle,
	Description: AlertDialogDescription,
	Body: AlertDialogBody,
	Footer: AlertDialogFooter,
	Action: AlertDialogAction,
	Cancel: AlertDialogCancel
} as const;

export const createAlertDialogController = createPopupController;

export type {
	AlertDialogActionProps,
	AlertDialogBodyProps,
	AlertDialogCancelProps,
	AlertDialogContentProps,
	AlertDialogDescriptionProps,
	AlertDialogFooterProps,
	AlertDialogHeaderProps,
	AlertDialogOverlayProps,
	AlertDialogPortalProps,
	AlertDialogRootProps,
	AlertDialogTitleProps,
	AlertDialogTriggerProps
};
