import TextMorphRoot, { type TextMorphRootProps } from './TextMorphRoot.svelte';
import TextMorphSegment, { type TextMorphSegmentProps } from './TextMorphSegment.svelte';
import {
	TEXT_MORPH_DEFAULT_SPRING,
	TEXT_MORPH_DEFAULT_STAGGER,
	TEXT_MORPH_ENTER_CLASS,
	textMorphSegments,
	TEXT_MORPH_NBSP,
	TEXT_MORPH_SPRING_CLASS,
	TEXT_MORPH_ENTERS,
	TEXT_MORPH_SPRINGS,
	TEXT_MORPH_TAGS,
	TEXT_MORPH_UNITS
} from './text-morph-tokens.js';
import type {
	TextMorphEnter,
	TextMorphSpring,
	TextMorphTag,
	TextMorphUnit
} from './text-morph-tokens.js';

export const TextMorph = {
	Root: TextMorphRoot,
	Segment: TextMorphSegment
} as const;

export {
	TEXT_MORPH_DEFAULT_SPRING,
	TEXT_MORPH_DEFAULT_STAGGER,
	TEXT_MORPH_ENTER_CLASS,
	textMorphSegments,
	TEXT_MORPH_NBSP,
	TEXT_MORPH_SPRING_CLASS,
	TEXT_MORPH_ENTERS,
	TEXT_MORPH_SPRINGS,
	TEXT_MORPH_TAGS,
	TEXT_MORPH_UNITS
};
export type { TextMorphEnter, TextMorphRootProps, TextMorphSegmentProps, TextMorphSpring, TextMorphTag, TextMorphUnit };
