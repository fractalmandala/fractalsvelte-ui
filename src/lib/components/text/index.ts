import TextRoot, {
	type TextAs,
	type TextRootProps,
	type TextTone,
	type TextWeight
} from './TextRoot.svelte';

export const Text = {
	Root: TextRoot
} as const;

export type { TextAs, TextRootProps, TextTone, TextWeight };
