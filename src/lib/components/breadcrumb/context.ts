import { createContext } from 'svelte';
import type { Snippet } from 'svelte';
import type { BreadcrumbSeparatorSpacing } from './breadcrumb-tokens.js';

export interface BreadcrumbEntry {
	id: string;
	label: () => string;
	node: () => HTMLElement | null;
}

export interface BreadcrumbContextValue {
	textSize: () => string;
	separator: () => Snippet | undefined;
	separatorSpacing: () => BreadcrumbSeparatorSpacing;
	expanded: () => boolean;
	collapsing: () => boolean;
	total: () => number;
	ordinalOf: (id: string) => number;
	visibleAt: (ordinal: number, total: number) => boolean;
	showToggle: () => boolean;
	expand: () => void;
	register: (entry: BreadcrumbEntry) => () => void;
}

export const [getBreadcrumbContext, setBreadcrumbContext, hasBreadcrumbContext] =
	createContext<BreadcrumbContextValue>();

const FALLBACK_CONTEXT: BreadcrumbContextValue = {
	textSize: () => 'text-sm',
	separator: () => undefined,
	separatorSpacing: () => 'mx-xs',
	expanded: () => true,
	collapsing: () => false,
	total: () => 0,
	ordinalOf: () => 0,
	visibleAt: () => true,
	showToggle: () => false,
	expand: () => undefined,
	register: () => () => undefined
};

export function useBreadcrumbContext(): BreadcrumbContextValue {
	return hasBreadcrumbContext() ? getBreadcrumbContext() : FALLBACK_CONTEXT;
}
