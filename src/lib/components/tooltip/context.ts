import { getContext, setContext } from 'svelte';
import type { OverlaySurface } from '../../tokens.js';

export interface TooltipContentContext {
	surface: () => OverlaySurface | undefined;
}

const TOOLTIP_CONTENT_KEY = Symbol('fractalsvelte-ui:tooltip-content');

export function setTooltipContentContext(value: TooltipContentContext) {
	setContext(TOOLTIP_CONTENT_KEY, value);
}

export function getTooltipContentContext(): TooltipContentContext | undefined {
	return getContext<TooltipContentContext | undefined>(TOOLTIP_CONTENT_KEY);
}
