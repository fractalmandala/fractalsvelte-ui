import { createContext } from 'svelte';

export interface ChipMeta {
	value: string;
	node: HTMLElement;
}

export interface ChipGroupContextValue {
	registerChip: (value: string, node: HTMLElement) => () => void;
	setFocused: (value: string | null) => void;
	selected: (value: string) => boolean;
	toggle: (value: string) => void;
	collapsed: (value: string) => boolean;
	tabStop: () => string | null;
	multiple: () => boolean;
	disabled: () => boolean;
	variant: () => string;
	size: () => string;
	shape: () => string;
	textSize: () => string;
}

export const [getChipGroupContext, setChipGroupContext, hasChipGroupContext] =
	createContext<ChipGroupContextValue>();

const FALLBACK_CONTEXT: ChipGroupContextValue = {
	registerChip: () => () => undefined,
	setFocused: () => undefined,
	selected: () => false,
	toggle: () => undefined,
	collapsed: () => false,
	tabStop: () => null,
	multiple: () => true,
	disabled: () => false,
	variant: () => 'secondary',
	size: () => 'h-sm',
	shape: () => 'mincurved',
	textSize: () => 'text-sm'
};

export function useChipGroupContext(): ChipGroupContextValue {
	return hasChipGroupContext() ? getChipGroupContext() : FALLBACK_CONTEXT;
}
