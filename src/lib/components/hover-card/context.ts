import { getContext, setContext } from 'svelte';

export const DEFAULT_HOVER_OPEN_DELAY = 300;
export const DEFAULT_HOVER_CLOSE_DELAY = 150;

export interface HoverCardHoverContext {
	openOnHover: () => boolean;
	openDelay: () => number;
	closeDelay: () => number;
}

const HOVER_CARD_HOVER_KEY = Symbol('fractalsvelte-ui:hover-card-hover');

export function setHoverCardHoverContext(value: HoverCardHoverContext) {
	setContext(HOVER_CARD_HOVER_KEY, value);
}

export function getHoverCardHoverContext(): HoverCardHoverContext | undefined {
	return getContext<HoverCardHoverContext | undefined>(HOVER_CARD_HOVER_KEY);
}
