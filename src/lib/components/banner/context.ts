import { createContext } from 'svelte';
import type { BannerSize, BannerTone } from './banner-tokens.js';

export interface BannerContextValue {
	tone: () => BannerTone;
	size: () => BannerSize;
	iconSize: () => number;
	titleText: () => string;
}

export const [getBannerContext, setBannerContext, hasBannerContext] =
	createContext<BannerContextValue>();

const FALLBACK_CONTEXT: BannerContextValue = {
	tone: () => 'info',
	size: () => 'md',
	iconSize: () => 18,
	titleText: () => 'text-md'
};

export function useBannerContext(): BannerContextValue {
	return hasBannerContext() ? getBannerContext() : FALLBACK_CONTEXT;
}
