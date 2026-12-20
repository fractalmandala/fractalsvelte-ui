import ProviderRoot, { type ProviderRootProps } from './ProviderRoot.svelte';

export const Provider = {
	Root: ProviderRoot
} as const;

export type { ProviderRootProps };
