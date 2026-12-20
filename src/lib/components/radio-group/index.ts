import RadioGroupItem, { type RadioGroupItemProps } from './RadioGroupItem.svelte';
import RadioGroupRoot, { type RadioGroupRootProps } from './RadioGroupRoot.svelte';

export const RadioGroup = {
	Root: RadioGroupRoot,
	Item: RadioGroupItem
} as const;

export type { RadioGroupItemProps, RadioGroupRootProps };
