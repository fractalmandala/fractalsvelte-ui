import TextRevealLine, { type TextRevealLineProps } from './TextRevealLine.svelte';
import TextRevealRoot, { type TextRevealRootProps } from './TextRevealRoot.svelte';
import TextRevealSegment, { type TextRevealSegmentProps } from './TextRevealSegment.svelte';
import {
	TEXT_REVEAL_DEFAULT_GAP,
	TEXT_REVEAL_DEFAULT_STAGGER,
	TEXT_REVEAL_ENTER_CLASS,
	TEXT_REVEAL_NBSP,
	textRevealLines,
	textRevealOffset,
	textRevealSegments,
	TEXT_REVEAL_SPRING_CLASS,
	TEXT_REVEAL_ENTERS,
	TEXT_REVEAL_GAPS,
	TEXT_REVEAL_SPRINGS,
	TEXT_REVEAL_TAGS,
	TEXT_REVEAL_UNITS
} from './text-reveal-tokens.js';
import type {
	TextRevealEnter,
	TextRevealSpring,
	TextRevealTag,
	TextRevealUnit
} from './text-reveal-tokens.js';

export const TextReveal = {
	Root: TextRevealRoot,
	Line: TextRevealLine,
	Segment: TextRevealSegment
} as const;

export {
	TEXT_REVEAL_DEFAULT_GAP,
	TEXT_REVEAL_DEFAULT_STAGGER,
	TEXT_REVEAL_ENTER_CLASS,
	TEXT_REVEAL_NBSP,
	textRevealLines,
	textRevealOffset,
	textRevealSegments,
	TEXT_REVEAL_SPRING_CLASS,
	TEXT_REVEAL_ENTERS,
	TEXT_REVEAL_GAPS,
	TEXT_REVEAL_SPRINGS,
	TEXT_REVEAL_TAGS,
	TEXT_REVEAL_UNITS
};
export type {
	TextRevealEnter,
	TextRevealLineProps,
	TextRevealRootProps,
	TextRevealSegmentProps,
	TextRevealSpring,
	TextRevealTag,
	TextRevealUnit
};
