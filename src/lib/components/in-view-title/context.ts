import { createContext } from 'svelte';
import type { InViewMode } from './in-view-title-tokens.js';

export interface InViewTitleContextValue {
	inView: () => boolean;
	mode: () => InViewMode;
	enterClass: () => string | undefined;
	springClass: () => string | undefined;
	clip: () => boolean;
	block: () => boolean;
	trackingClass: () => string | undefined;
}

export const [getInViewTitleContext, setInViewTitleContext, hasInViewTitleContext] =
	createContext<InViewTitleContextValue>();

const FALLBACK_CONTEXT: InViewTitleContextValue = {
	inView: () => true,
	mode: () => 'reveal',
	enterClass: () => undefined,
	springClass: () => 'spring-slow',
	clip: () => false,
	block: () => false,
	trackingClass: () => undefined
};

export function useInViewTitleContext(): InViewTitleContextValue {
	return hasInViewTitleContext() ? getInViewTitleContext() : FALLBACK_CONTEXT;
}
