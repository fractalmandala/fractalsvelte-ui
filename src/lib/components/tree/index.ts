import TreeEmpty, { type TreeEmptyProps } from './TreeEmpty.svelte';
import TreeItem, { type TreeItemProps } from './TreeItem.svelte';
import TreeRoot, { type TreeRootProps } from './TreeRoot.svelte';
import type { TreeItemState } from './context.js';

export const Tree = {
	Root: TreeRoot,
	Item: TreeItem,
	Empty: TreeEmpty
} as const;

export type { TreeEmptyProps, TreeItemProps, TreeItemState, TreeRootProps };

export { TREE_INDENTS, type TreeIndent } from './tree-tokens.js';
