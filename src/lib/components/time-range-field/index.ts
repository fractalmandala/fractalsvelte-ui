import TimeFieldSegment, { type TimeFieldSegmentProps } from '../../internal/date-time/TimeFieldSegment.svelte';
import TimeRangeFieldInput, { type TimeRangeFieldInputProps } from './TimeRangeFieldInput.svelte';
import TimeRangeFieldLabel, { type TimeRangeFieldLabelProps } from './TimeRangeFieldLabel.svelte';
import TimeRangeFieldRoot, { type TimeRangeFieldRootProps } from './TimeRangeFieldRoot.svelte';

export const TimeRangeField = {
	Root: TimeRangeFieldRoot,
	Label: TimeRangeFieldLabel,
	Input: TimeRangeFieldInput,
	Segment: TimeFieldSegment
} as const;

export type TimeRangeFieldSegmentProps = TimeFieldSegmentProps;

export type { TimeRangeFieldInputProps, TimeRangeFieldLabelProps, TimeRangeFieldRootProps };
