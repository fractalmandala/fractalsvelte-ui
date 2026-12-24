import ContainerRoot, { type ContainerRootProps } from './ContainerRoot.svelte';

export const Container = {
	Root: ContainerRoot
} as const;

export type { ContainerRootProps };
