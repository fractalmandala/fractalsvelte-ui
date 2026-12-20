import ButtonGroup, { type ButtonGroupProps } from './ButtonGroup.svelte';
import ButtonRoot, { type ButtonRootProps } from './ButtonRoot.svelte';

export const Button = {
	Root: ButtonRoot,
	Group: ButtonGroup
} as const;

export type { ButtonGroupProps, ButtonRootProps };
