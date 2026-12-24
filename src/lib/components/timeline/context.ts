import { createContext } from 'svelte';
import type { Orientation, TextSize } from '../../tokens.js';
import type { TimelineLine, TimelineMarkerStyle, TimelineSpacing, TimelineTone } from './timeline-tokens.js';

export interface TimelineItemState {
	index: number;
	total: number;
	current: boolean;
	ordinal: string;
}

export interface TimelineContextValue {
	orientation: () => Orientation;
	line: () => TimelineLine;
	marker: () => TimelineMarkerStyle;
	dense: () => boolean;
	spacing: () => TimelineSpacing;
	textSize: () => TextSize;
	register: (id: string) => () => void;
	indexOf: (id: string) => number;
	total: () => number;
}

export interface TimelineItemContextValue {
	index: () => number;
	total: () => number;
	current: () => boolean;
	tone: () => TimelineTone;
	date: () => string;
	datetime: () => string;
}

export const [getTimelineContext, setTimelineContext, hasTimelineContext] =
	createContext<TimelineContextValue>();

export const [getTimelineItemContext, setTimelineItemContext, hasTimelineItemContext] =
	createContext<TimelineItemContextValue>();

const FALLBACK_CONTEXT: TimelineContextValue = {
	orientation: () => 'vertical',
	line: () => 'solid',
	marker: () => 'dot',
	dense: () => false,
	spacing: () => 'lg',
	textSize: () => 'text-sm',
	register: () => () => undefined,
	indexOf: () => 0,
	total: () => 0
};

const FALLBACK_ITEM_CONTEXT: TimelineItemContextValue = {
	index: () => 0,
	total: () => 0,
	current: () => false,
	tone: () => 'neutral',
	date: () => '',
	datetime: () => ''
};

export function useTimelineContext(): TimelineContextValue {
	return hasTimelineContext() ? getTimelineContext() : FALLBACK_CONTEXT;
}

export function useTimelineItemContext(): TimelineItemContextValue {
	return hasTimelineItemContext() ? getTimelineItemContext() : FALLBACK_ITEM_CONTEXT;
}
