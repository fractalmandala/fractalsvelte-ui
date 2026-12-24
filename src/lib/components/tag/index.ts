import TagGroup, { type TagGroupProps } from './TagGroup.svelte';
import TagItem, { type TagItemProps } from './TagItem.svelte';
import TagRoot, { type TagRootProps } from './TagRoot.svelte';

export const Tag = {
	Root: TagRoot,
	Item: TagItem,
	Group: TagGroup
} as const;

export type { TagGroupProps, TagItemProps, TagRootProps };

export {
	TAG_GAPS,
	TAG_ORIENTATIONS,
	TAG_SHAPES,
	TAG_SIZES,
	TAG_TEXT_SIZES,
	TAG_TONES,
	TAG_VARIANTS,
	defaultTagGap,
	defaultTagShape,
	defaultTagSize,
	defaultTagTextSize,
	defaultTagVariant,
	type TagGap,
	type TagOrientation,
	type TagShape,
	type TagSize,
	type TagTextSize,
	type TagTone,
	type TagVariant
} from './tag-tokens.js';
