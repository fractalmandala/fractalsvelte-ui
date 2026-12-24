import SkeletonAvatar, { type SkeletonAvatarProps } from './SkeletonAvatar.svelte';
import SkeletonBlock, { type SkeletonBlockProps } from './SkeletonBlock.svelte';
import SkeletonButton, { type SkeletonButtonProps } from './SkeletonButton.svelte';
import SkeletonRoot, { type SkeletonRootProps } from './SkeletonRoot.svelte';
import SkeletonText, { type SkeletonTextProps } from './SkeletonText.svelte';

export const Skeleton = {
	Root: SkeletonRoot,
	Block: SkeletonBlock,
	Text: SkeletonText,
	Avatar: SkeletonAvatar,
	Button: SkeletonButton
} as const;

export type {
	SkeletonAvatarProps,
	SkeletonBlockProps,
	SkeletonButtonProps,
	SkeletonRootProps,
	SkeletonTextProps
};

export {
	SKELETON_FILLS,
	SKELETON_MAX_LINES,
	SKELETON_MOTIONS,
	type SkeletonFill,
	type SkeletonMotion
} from './skeleton-tokens.js';
