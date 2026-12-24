import { createContext } from 'svelte';

export interface BeforeAfterContextValue {
	fraction: () => number;
	step: () => number;
	disabled: () => boolean;
	setFraction: (next: number) => void;
}

export const [getBeforeAfterContext, setBeforeAfterContext, hasBeforeAfterContext] =
	createContext<BeforeAfterContextValue>();

const FALLBACK_CONTEXT: BeforeAfterContextValue = {
	fraction: () => 0.5,
	step: () => 2,
	disabled: () => false,
	setFraction: () => undefined
};

export function useBeforeAfterContext(): BeforeAfterContextValue {
	return hasBeforeAfterContext() ? getBeforeAfterContext() : FALLBACK_CONTEXT;
}
