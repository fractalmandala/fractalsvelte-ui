import { getContext, setContext } from 'svelte';
import type { ToastController } from './toast-controller.svelte.js';
import type { ToastAlign, ToastDismissReason, ToastSide } from './toast-tokens.js';
import type { Gap } from '../../tokens.js';

export interface ToastRootContext {
	side: () => ToastSide;
	align: () => ToastAlign;
	gap: () => Gap;
	controller: () => ToastController | undefined;
	paused: () => boolean;
}

export interface ToastItemContext {
	requestClose: (reason: ToastDismissReason) => void;
	fraction: () => number;
	dismissible: () => boolean;
}

const TOAST_ROOT_KEY = Symbol('fractalsvelte-ui:toast-root');
const TOAST_ITEM_KEY = Symbol('fractalsvelte-ui:toast-item');

export function setToastRootContext(value: ToastRootContext) {
	setContext(TOAST_ROOT_KEY, value);
}

export function getToastRootContext(): ToastRootContext | undefined {
	return getContext<ToastRootContext | undefined>(TOAST_ROOT_KEY);
}

export function setToastItemContext(value: ToastItemContext) {
	setContext(TOAST_ITEM_KEY, value);
}

export function getToastItemContext(): ToastItemContext | undefined {
	return getContext<ToastItemContext | undefined>(TOAST_ITEM_KEY);
}
