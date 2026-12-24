import { createContext } from 'svelte';
import { DEFAULT_MENTION_SYMBOLS, type MentionPlacement } from './mention-input-tokens.js';

export interface MentionOptionEntry {
	id: string;
	value: string;
	label: () => string;
	detail: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface MentionFieldSelection {
	start: number;
	end: number;
}

export interface MentionInputContextValue {
	text: () => string;
	query: () => string;
	symbol: () => string;
	symbols: () => readonly string[];
	open: () => boolean;
	multiline: () => boolean;
	disabled: () => boolean;
	label: () => string;
	status: () => string;
	anchored: () => boolean;
	placement: () => MentionPlacement;
	selection: () => MentionFieldSelection;
	activeId: () => string | null;
	optionCount: () => number;
	fieldId: () => string;
	listId: () => string;
	statusId: () => string;
	describedBy: () => string | undefined;
	uid: (value: string) => string;
	register: (entry: MentionOptionEntry) => () => void;
	isHighlighted: (id: string) => boolean;
	hover: (id: string) => void;
	accept: (id: string) => void;
	setText: (next: string, start: number, end: number) => void;
	refresh: (start: number, end: number) => void;
	setFieldNode: (node: HTMLInputElement | HTMLTextAreaElement | null) => void;
	focusIn: () => void;
	focusOut: () => void;
	keydown: (event: KeyboardEvent) => void;
	dismiss: () => void;
}

export const [getMentionInputContext, setMentionInputContext, hasMentionInputContext] =
	createContext<MentionInputContextValue>();

const FALLBACK_CONTEXT: MentionInputContextValue = {
	text: () => '',
	query: () => '',
	symbol: () => DEFAULT_MENTION_SYMBOLS[0],
	symbols: () => DEFAULT_MENTION_SYMBOLS,
	open: () => false,
	multiline: () => false,
	disabled: () => false,
	label: () => 'Mentions',
	status: () => '',
	anchored: () => false,
	placement: () => 'auto',
	selection: () => ({ start: 0, end: 0 }),
	activeId: () => null,
	optionCount: () => 0,
	fieldId: () => 'mention-input-field',
	listId: () => 'mention-input-list',
	statusId: () => 'mention-input-status',
	describedBy: () => undefined,
	uid: (value) => `mention-option-${value.replace(/\s+/g, '-')}`,
	register: () => () => undefined,
	isHighlighted: () => false,
	hover: () => undefined,
	accept: () => undefined,
	setText: () => undefined,
	refresh: () => undefined,
	setFieldNode: () => undefined,
	focusIn: () => undefined,
	focusOut: () => undefined,
	keydown: () => undefined,
	dismiss: () => undefined
};

export function useMentionInputContext(): MentionInputContextValue {
	return hasMentionInputContext() ? getMentionInputContext() : FALLBACK_CONTEXT;
}
