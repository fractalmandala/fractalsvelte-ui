import CodeRoot, { type CodeBorder, type CodeRootProps, type CodeSurface } from './CodeRoot.svelte';

export const Code = {
	Root: CodeRoot
} as const;

export type { CodeBorder, CodeRootProps, CodeSurface };
