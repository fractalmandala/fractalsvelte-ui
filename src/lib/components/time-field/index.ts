import TimeFieldSegment, { type TimeFieldSegmentProps } from '../../internal/date-time/TimeFieldSegment.svelte';
import TimeFieldInput, { type TimeFieldInputProps } from './TimeFieldInput.svelte';
import TimeFieldLabel, { type TimeFieldLabelProps } from './TimeFieldLabel.svelte';
import TimeFieldRoot, { type TimeFieldRootProps } from './TimeFieldRoot.svelte';

export const TimeField = {
	Root: TimeFieldRoot,
	Label: TimeFieldLabel,
	Input: TimeFieldInput,
	Segment: TimeFieldSegment
} as const;

export type { TimeFieldInputProps, TimeFieldLabelProps, TimeFieldRootProps, TimeFieldSegmentProps };
