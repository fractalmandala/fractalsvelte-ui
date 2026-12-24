import { createContext } from 'svelte';
import type { SkeletonFill, SkeletonMotion } from './skeleton-tokens.js';

export interface SkeletonContextValue {
	motion: () => SkeletonMotion;
	fill: () => SkeletonFill;
}

export const [getSkeletonContext, setSkeletonContext, hasSkeletonContext] =
	createContext<SkeletonContextValue>();

const FALLBACK_CONTEXT: SkeletonContextValue = {
	motion: () => 'pulse',
	fill: () => 'panel'
};

export function useSkeletonContext(): SkeletonContextValue {
	return hasSkeletonContext() ? getSkeletonContext() : FALLBACK_CONTEXT;
}
