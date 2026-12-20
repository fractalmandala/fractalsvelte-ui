import CheckboxGroup, { type CheckboxGroupProps } from './CheckboxGroup.svelte';
import CheckboxGroupLabel, { type CheckboxGroupLabelProps } from './CheckboxGroupLabel.svelte';
import CheckboxRoot, { type CheckboxRootProps } from './CheckboxRoot.svelte';

export const Checkbox = {
	Root: CheckboxRoot,
	Group: CheckboxGroup,
	GroupLabel: CheckboxGroupLabel
} as const;

export type { CheckboxGroupLabelProps, CheckboxGroupProps, CheckboxRootProps };
