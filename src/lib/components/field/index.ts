import FieldDescription, { type FieldDescriptionProps } from './FieldDescription.svelte';
import FieldError, { type FieldErrorProps } from './FieldError.svelte';
import FieldRoot, { type FieldRootProps } from './FieldRoot.svelte';

export const Field = {
	Root: FieldRoot,
	Description: FieldDescription,
	Error: FieldError
} as const;

export type { FieldDescriptionProps, FieldErrorProps, FieldRootProps };
