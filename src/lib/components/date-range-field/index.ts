import DateFieldSegment, { type DateFieldSegmentProps } from '../../internal/date-time/DateFieldSegment.svelte';
import DateRangeFieldInput, { type DateRangeFieldInputProps } from '../../internal/date-time/DateRangeFieldInput.svelte';
import DateRangeFieldLabel, { type DateRangeFieldLabelProps } from '../../internal/date-time/DateRangeFieldLabel.svelte';
import DateRangeFieldRoot, { type DateRangeFieldRootProps } from './DateRangeFieldRoot.svelte';

export const DateRangeField = {
	Root: DateRangeFieldRoot,
	Label: DateRangeFieldLabel,
	Input: DateRangeFieldInput,
	Segment: DateFieldSegment
} as const;

export type DateRangeFieldSegmentProps = DateFieldSegmentProps;

export type { DateRangeFieldInputProps, DateRangeFieldLabelProps, DateRangeFieldRootProps };
