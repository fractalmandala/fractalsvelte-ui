import { createContext } from 'svelte';
import {
	defaultTagGap,
	defaultTagShape,
	defaultTagSize,
	defaultTagTextSize,
	defaultTagVariant,
	type TagGap,
	type TagShape,
	type TagSize,
	type TagTextSize,
	type TagTone,
	type TagVariant
} from './tag-tokens.js';

export interface TagRootContextValue {
	variant: () => TagVariant;
	tone: () => TagTone | undefined;
	size: () => TagSize;
	shape: () => TagShape;
	textSize: () => TagTextSize;
	gap: () => TagGap;
	disabled: () => boolean;
}

export const [getTagContext, setTagContext, hasTagContext] =
	createContext<TagRootContextValue>();

const FALLBACK_CONTEXT: TagRootContextValue = {
	variant: () => defaultTagVariant,
	tone: () => undefined,
	size: () => defaultTagSize,
	shape: () => defaultTagShape,
	textSize: () => defaultTagTextSize,
	gap: () => defaultTagGap,
	disabled: () => false
};

export function useTagContext(): TagRootContextValue {
	return hasTagContext() ? getTagContext() : FALLBACK_CONTEXT;
}
