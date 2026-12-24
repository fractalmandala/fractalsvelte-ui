import EmptyStateAction, { type EmptyStateActionProps } from './EmptyStateAction.svelte';
import EmptyStateDescription, {
	type EmptyStateDescriptionProps
} from './EmptyStateDescription.svelte';
import EmptyStateMedia, { type EmptyStateMediaProps } from './EmptyStateMedia.svelte';
import EmptyStateRoot, { type EmptyStateRootProps } from './EmptyStateRoot.svelte';
import EmptyStateTitle, { type EmptyStateTitleProps } from './EmptyStateTitle.svelte';

export const EmptyState = {
	Root: EmptyStateRoot,
	Media: EmptyStateMedia,
	Title: EmptyStateTitle,
	Description: EmptyStateDescription,
	Action: EmptyStateAction
} as const;

export type {
	EmptyStateActionProps,
	EmptyStateDescriptionProps,
	EmptyStateMediaProps,
	EmptyStateRootProps,
	EmptyStateTitleProps
};

export {
	EMPTY_STATE_ORIENTATIONS,
	EMPTY_STATE_SIZES,
	EMPTY_STATE_TITLE_LEVELS,
	EMPTY_STATE_TITLE_WEIGHT,
	type EmptyStateOrientation,
	type EmptyStateSize,
	type EmptyStateTitleLevel,
	type EmptyStateTitleWeight
} from './empty-state-tokens.js';
