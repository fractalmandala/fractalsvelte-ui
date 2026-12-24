import BlockquoteRoot, {
	type BlockquoteAccent,
	type BlockquoteBorder,
	type BlockquoteRootProps
} from './BlockquoteRoot.svelte';

export const Blockquote = {
	Root: BlockquoteRoot
} as const;

export type { BlockquoteAccent, BlockquoteBorder, BlockquoteRootProps };
