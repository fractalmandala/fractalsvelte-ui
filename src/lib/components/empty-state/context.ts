import { createContext } from 'svelte';
import {
	defaultEmptyStateOrientation,
	defaultEmptyStateSize,
	type EmptyStateOrientation,
	type EmptyStateSize
} from './empty-state-tokens.js';

export interface EmptyStateContextValue {
	orientation: () => EmptyStateOrientation;
	size: () => EmptyStateSize;
	centered: () => boolean;
}

export const [getEmptyStateContext, setEmptyStateContext, hasEmptyStateContext] =
	createContext<EmptyStateContextValue>();

const FALLBACK_CONTEXT: EmptyStateContextValue = {
	orientation: () => defaultEmptyStateOrientation,
	size: () => defaultEmptyStateSize,
	centered: () => true
};

export function useEmptyStateContext(): EmptyStateContextValue {
	return hasEmptyStateContext() ? getEmptyStateContext() : FALLBACK_CONTEXT;
}
