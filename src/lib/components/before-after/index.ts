import BeforeAfterAfter, { type BeforeAfterAfterProps } from './BeforeAfterAfter.svelte';
import BeforeAfterBefore, { type BeforeAfterBeforeProps } from './BeforeAfterBefore.svelte';
import BeforeAfterDivider, { type BeforeAfterDividerProps } from './BeforeAfterDivider.svelte';
import BeforeAfterHandle, { type BeforeAfterHandleProps } from './BeforeAfterHandle.svelte';
import BeforeAfterRoot, { type BeforeAfterRootProps } from './BeforeAfterRoot.svelte';
import { BEFORE_AFTER_FRAMES } from './before-after-tokens.js';
import type { BeforeAfterFrame } from './before-after-tokens.js';

export const BeforeAfter = {
	Root: BeforeAfterRoot,
	Before: BeforeAfterBefore,
	After: BeforeAfterAfter,
	Divider: BeforeAfterDivider,
	Handle: BeforeAfterHandle
} as const;

export { BEFORE_AFTER_FRAMES };
export type { BeforeAfterFrame };

export type {
	BeforeAfterAfterProps,
	BeforeAfterBeforeProps,
	BeforeAfterDividerProps,
	BeforeAfterHandleProps,
	BeforeAfterRootProps
};
