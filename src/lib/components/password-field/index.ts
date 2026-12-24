import PasswordFieldRoot, { type PasswordFieldRootProps } from './PasswordFieldRoot.svelte';
import PasswordFieldToggle, { type PasswordFieldToggleProps } from './PasswordFieldToggle.svelte';
import type { PasswordFieldContext } from './context.js';

export const PasswordField = {
	Root: PasswordFieldRoot,
	Toggle: PasswordFieldToggle
} as const;

export type { PasswordFieldContext, PasswordFieldRootProps, PasswordFieldToggleProps };
