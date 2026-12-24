export const TREE_INDENTS = ['pl-xs', 'pl-sm', 'pl-md', 'pl-bs', 'pl-lg'] as const;
export type TreeIndent = (typeof TREE_INDENTS)[number];

export const TREE_TYPEAHEAD_MS = 400;
