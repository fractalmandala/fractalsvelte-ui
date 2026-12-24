import { createContext } from 'svelte';

export interface SideNavEntry {
	value: string;
	label: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface SideNavContextValue {
	rootDisabled: () => boolean;
	roving: () => boolean;
	collapsed: () => boolean;
	isCurrent: (value: string, fallback: boolean) => boolean;
	tabIndexFor: (value: string) => number;
	activate: (value: string) => void;
	setFocused: (value: string) => void;
	register: (entry: SideNavEntry) => () => void;
}

export const [getSideNavContext, setSideNavContext, hasSideNavContext] =
	createContext<SideNavContextValue>();

const FALLBACK_CONTEXT: SideNavContextValue = {
	rootDisabled: () => false,
	roving: () => false,
	collapsed: () => false,
	isCurrent: (_value, fallback) => fallback,
	tabIndexFor: () => 0,
	activate: () => undefined,
	setFocused: () => undefined,
	register: () => () => undefined
};

export function useSideNavContext(): SideNavContextValue {
	return hasSideNavContext() ? getSideNavContext() : FALLBACK_CONTEXT;
}
