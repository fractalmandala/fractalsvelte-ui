import ToastAction, { type ToastActionProps } from './ToastAction.svelte';
import ToastClose, { type ToastCloseProps } from './ToastClose.svelte';
import ToastDescription, { type ToastDescriptionProps } from './ToastDescription.svelte';
import ToastItem, { type ToastItemProps } from './ToastItem.svelte';
import ToastProgress, { type ToastProgressProps } from './ToastProgress.svelte';
import ToastRoot, { type ToastRootProps } from './ToastRoot.svelte';
import ToastStack, { type ToastStackProps } from './ToastStack.svelte';
import ToastTitle, { type ToastTitleProps } from './ToastTitle.svelte';

export const Toast = {
	Root: ToastRoot,
	Stack: ToastStack,
	Item: ToastItem,
	Title: ToastTitle,
	Description: ToastDescription,
	Action: ToastAction,
	Close: ToastClose,
	Progress: ToastProgress
} as const;

export { createToastController } from './toast-controller.svelte.js';
export type {
	ToastActionData,
	ToastController,
	ToastControllerOptions,
	ToastInput,
	ToastRecord
} from './toast-controller.svelte.js';
export {
	TOAST_SIDES,
	TOAST_ALIGNS,
	DEFAULT_TOAST_DURATION,
	DEFAULT_TOAST_LIMIT,
	defaultToastSide,
	defaultToastAlign
} from './toast-tokens.js';
export type { ToastAlign, ToastDismissReason, ToastSide } from './toast-tokens.js';

export type {
	ToastActionProps,
	ToastCloseProps,
	ToastDescriptionProps,
	ToastItemProps,
	ToastProgressProps,
	ToastRootProps,
	ToastStackProps,
	ToastTitleProps
};
