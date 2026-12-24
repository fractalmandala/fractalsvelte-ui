import { createContext } from 'svelte';

export interface TreeItemEntry {
	id: string;
	value: string;
	label: () => string;
	disabled: () => boolean;
	branch: () => boolean;
	node: () => HTMLElement | null;
	level: () => number;
	parent: () => string | null;
	ancestors: () => string[];
}

export interface TreeItemState {
	selected: boolean;
	expanded: boolean;
	focused: boolean;
	branch: boolean;
	level: number;
}

export interface TreeContextValue {
	type: () => 'single' | 'multiple';
	enabled: () => boolean;
	uid: (value: string) => string;
	indentClass: () => string;
	register: (entry: TreeItemEntry) => () => void;
	isSelected: (value: string) => boolean;
	isExpanded: (value: string) => boolean;
	isFocused: (value: string) => boolean;
	setFocused: (value: string) => void;
	focusValue: (value: string) => void;
	toggleExpansion: (value: string) => void;
	seedExpansion: (value: string, next: boolean) => void;
	commit: (value: string, additive: boolean, extend: boolean) => void;
}

export interface TreeItemContextValue {
	value: () => string;
	level: () => number;
	ancestors: () => string[];
}

export const [getTreeContext, setTreeContext, hasTreeContext] = createContext<TreeContextValue>();

export const [getTreeItemContext, setTreeItemContext, hasTreeItemContext] =
	createContext<TreeItemContextValue>();

const FALLBACK_TREE_CONTEXT: TreeContextValue = {
	type: () => 'single',
	enabled: () => false,
	uid: (value) => `tree-node-${value.replace(/\s+/g, '-')}`,
	indentClass: () => 'pl-sm',
	register: () => () => undefined,
	isSelected: () => false,
	isExpanded: () => false,
	isFocused: () => false,
	setFocused: () => undefined,
	focusValue: () => undefined,
	toggleExpansion: () => undefined,
	seedExpansion: () => undefined,
	commit: () => undefined
};

const FALLBACK_ITEM_CONTEXT: TreeItemContextValue = {
	value: () => '',
	level: () => 1,
	ancestors: () => []
};

export function useTreeContext(): TreeContextValue {
	return hasTreeContext() ? getTreeContext() : FALLBACK_TREE_CONTEXT;
}

export function useTreeItemContext(): TreeItemContextValue {
	return hasTreeItemContext() ? getTreeItemContext() : FALLBACK_ITEM_CONTEXT;
}
