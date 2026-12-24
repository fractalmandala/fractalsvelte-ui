import type { Orientation } from '../../tokens.js';

export const TIMELINE_LINES = ['solid', 'dashed', 'none'] as const;
export type TimelineLine = (typeof TIMELINE_LINES)[number];

export const TIMELINE_MARKERS = ['dot', 'number', 'none'] as const;
export type TimelineMarkerStyle = (typeof TIMELINE_MARKERS)[number];

export const TIMELINE_SPACINGS = ['xs', 'sm', 'md', 'bs', 'lg', 'xl'] as const;
export type TimelineSpacing = (typeof TIMELINE_SPACINGS)[number];

export const TIMELINE_TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type TimelineTone = (typeof TIMELINE_TONES)[number];

export const defaultTimelineSpacing: TimelineSpacing = 'lg';
export const defaultTimelineLine: TimelineLine = 'solid';
export const defaultTimelineMarker: TimelineMarkerStyle = 'dot';
export const defaultTimelineTone: TimelineTone = 'neutral';

export const TIMELINE_SPACING_BLOCK: Record<TimelineSpacing, string> = {
	xs: 'pb-xs',
	sm: 'pb-sm',
	md: 'pb-md',
	bs: 'pb-bs',
	lg: 'pb-lg',
	xl: 'pb-xl'
};

export const TIMELINE_SPACING_INLINE: Record<TimelineSpacing, string> = {
	xs: 'gap-xs',
	sm: 'gap-sm',
	md: 'gap-md',
	bs: 'gap-bs',
	lg: 'gap-lg',
	xl: 'gap-xl'
};

export const TIMELINE_DOT_SIZES = { dense: 'h-xs', regular: 'h-sm' } as const;

export const TIMELINE_NUMBER_SIZES = { dense: 'h-sm', regular: 'h-bs' } as const;

export function timelineConnectorClasses(
	line: TimelineLine,
	orientation: Orientation
): string[] {
	if (line === 'none') return [];
	if (orientation === 'horizontal') return ['grow', line === 'dashed' ? 'bt-dash' : 'bt-sub'];
	return ['grow', line === 'dashed' ? 'bl-dash' : 'bl-sub'];
}
