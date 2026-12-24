import { createContext } from 'svelte';
import type { InlineEditBlur, InlineEditCaretMode, InlineEditPhase } from './inline-edit-tokens.js';

export interface InlineEditContextValue {
	label: () => string;
	placeholder: () => string;
	text: () => string;
	draft: () => string;
	editing: () => boolean;
	editable: () => boolean;
	disabled: () => boolean;
	multiline: () => boolean;
	phase: () => InlineEditPhase;
	error: () => string | null;
	caretMode: () => InlineEditCaretMode;
	blur: () => InlineEditBlur;
	fieldId: () => string;
	messageId: () => string;
	announceId: () => string;
	setDraft: (next: string) => void;
	begin: (mode?: InlineEditCaretMode) => void;
	submit: () => void;
	cancel: () => void;
	handleBlur: () => void;
	setFieldNode: (node: HTMLInputElement | HTMLTextAreaElement | null) => void;
	setDisplayNode: (node: HTMLButtonElement | null) => void;
}

export const [getInlineEditContext, setInlineEditContext, hasInlineEditContext] =
	createContext<InlineEditContextValue>();

const FALLBACK_CONTEXT: InlineEditContextValue = {
	label: () => 'Value',
	placeholder: () => '',
	text: () => '',
	draft: () => '',
	editing: () => false,
	editable: () => false,
	disabled: () => false,
	multiline: () => false,
	phase: () => 'idle',
	error: () => null,
	caretMode: () => 'all',
	blur: () => 'commit',
	fieldId: () => 'inline-edit-field',
	messageId: () => 'inline-edit-message',
	announceId: () => 'inline-edit-announce',
	setDraft: () => undefined,
	begin: () => undefined,
	submit: () => undefined,
	cancel: () => undefined,
	handleBlur: () => undefined,
	setFieldNode: () => undefined,
	setDisplayNode: () => undefined
};

export function useInlineEditContext(): InlineEditContextValue {
	return hasInlineEditContext() ? getInlineEditContext() : FALLBACK_CONTEXT;
}
