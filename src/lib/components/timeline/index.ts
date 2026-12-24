import TimelineContent, { type TimelineContentProps } from './TimelineContent.svelte';
import TimelineDate, { type TimelineDateProps } from './TimelineDate.svelte';
import TimelineDescription, { type TimelineDescriptionProps } from './TimelineDescription.svelte';
import TimelineItem, { type TimelineItemProps } from './TimelineItem.svelte';
import TimelineRoot, { type TimelineRootProps } from './TimelineRoot.svelte';
import TimelineTitle, {
	type TimelineTitleLevel,
	type TimelineTitleProps,
	type TimelineTitleWeight
} from './TimelineTitle.svelte';
import type { TimelineItemState } from './context.js';

export const Timeline = {
	Root: TimelineRoot,
	Item: TimelineItem,
	Date: TimelineDate,
	Title: TimelineTitle,
	Description: TimelineDescription,
	Content: TimelineContent
} as const;

export type {
	TimelineContentProps,
	TimelineDateProps,
	TimelineDescriptionProps,
	TimelineItemProps,
	TimelineItemState,
	TimelineRootProps,
	TimelineTitleLevel,
	TimelineTitleProps,
	TimelineTitleWeight
};

export {
	TIMELINE_LINES,
	TIMELINE_MARKERS,
	TIMELINE_SPACINGS,
	TIMELINE_TONES,
	type TimelineLine,
	type TimelineMarkerStyle,
	type TimelineSpacing,
	type TimelineTone
} from './timeline-tokens.js';
