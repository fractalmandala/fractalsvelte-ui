import { createContext } from 'svelte';

export interface SwipeActionsContextValue {
	openId: () => string | null;
	claim: (id: string) => boolean;
	release: (id: string) => void;
	isClaimed: (id: string) => boolean;
}

export const [getSwipeActionsContext, setSwipeActionsContext, hasSwipeActionsContext] =
	createContext<SwipeActionsContextValue>();

const FALLBACK_CONTEXT: SwipeActionsContextValue = {
	openId: () => null,
	claim: () => true,
	release: () => undefined,
	isClaimed: () => true
};

export function useSwipeActionsContext(): SwipeActionsContextValue {
	return hasSwipeActionsContext() ? getSwipeActionsContext() : FALLBACK_CONTEXT;
}
