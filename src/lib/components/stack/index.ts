import StackRoot, { type StackRootProps, type StackJustify } from './StackRoot.svelte';

export const Stack = {
	Root: StackRoot
} as const;

export type { StackJustify, StackRootProps };
