import { getContext, setContext } from 'svelte';

export interface PasswordFieldContext {
	visible: () => boolean;
	disabled: () => boolean;
	toggle: () => void;
}

const PASSWORD_FIELD_KEY = Symbol('fractalsvelte-ui:password-field');

export function setPasswordFieldContext(value: PasswordFieldContext) {
	setContext(PASSWORD_FIELD_KEY, value);
}

export function getPasswordFieldContext(): PasswordFieldContext {
	const context = getContext<PasswordFieldContext | undefined>(PASSWORD_FIELD_KEY);
	if (!context) {
		throw new Error('PasswordField.Toggle must be rendered inside a PasswordField.Root');
	}
	return context;
}
