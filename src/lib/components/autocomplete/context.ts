import { createContext } from 'svelte';

export interface AutocompleteContextValue {
	type: () => 'single' | 'multiple';
	hasText: () => boolean;
	setQuery: (next: string) => void;
	clear: () => void;
}

export const [getAutocompleteContext, setAutocompleteContext, hasAutocompleteContext] =
	createContext<AutocompleteContextValue>();

const FALLBACK_CONTEXT: AutocompleteContextValue = {
	type: () => 'single',
	hasText: () => false,
	setQuery: () => undefined,
	clear: () => undefined
};

export function useAutocompleteContext(): AutocompleteContextValue {
	return hasAutocompleteContext() ? getAutocompleteContext() : FALLBACK_CONTEXT;
}
