import { createContext } from 'svelte';

export interface ListboxItemEntry {
	id: string;
	value: string;
	label: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface ListboxContextValue {
	type: () => 'single' | 'multiple';
	enabled: () => boolean;
	uid: (value: string) => string;
	register: (entry: ListboxItemEntry) => () => void;
	isSelected: (value: string) => boolean;
	isHighlighted: (id: string) => boolean;
	hover: (id: string) => void;
	activate: (id: string, additive: boolean) => void;
	values: () => string[];
	selectedLabels: () => string[];
}

export interface ListboxGroupContextValue {
	headingId: () => string | null;
	claim: (id: string) => void;
	release: (id: string) => void;
}

export const [getListboxContext, setListboxContext, hasListboxContext] =
	createContext<ListboxContextValue>();

export const [getListboxGroupContext, setListboxGroupContext, hasListboxGroupContext] =
	createContext<ListboxGroupContextValue>();

const FALLBACK_CONTEXT: ListboxContextValue = {
	type: () => 'single',
	enabled: () => false,
	uid: (value) => `listbox-option-${value.replace(/\s+/g, '-')}`,
	register: () => () => undefined,
	isSelected: () => false,
	isHighlighted: () => false,
	hover: () => undefined,
	activate: () => undefined,
	values: () => [],
	selectedLabels: () => []
};

const FALLBACK_GROUP_CONTEXT: ListboxGroupContextValue = {
	headingId: () => null,
	claim: () => undefined,
	release: () => undefined
};

export function useListboxContext(): ListboxContextValue {
	return hasListboxContext() ? getListboxContext() : FALLBACK_CONTEXT;
}

export function useListboxGroupContext(): ListboxGroupContextValue {
	return hasListboxGroupContext() ? getListboxGroupContext() : FALLBACK_GROUP_CONTEXT;
}
