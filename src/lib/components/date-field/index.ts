import DateFieldInput, { type DateFieldInputProps } from '../../internal/date-time/DateFieldInput.svelte';
import DateFieldLabel, { type DateFieldLabelProps } from '../../internal/date-time/DateFieldLabel.svelte';
import DateFieldSegment, { type DateFieldSegmentProps } from '../../internal/date-time/DateFieldSegment.svelte';
import DateFieldRoot, { type DateFieldRootProps } from './DateFieldRoot.svelte';

export const DateField = {
	Root: DateFieldRoot,
	Label: DateFieldLabel,
	Input: DateFieldInput,
	Segment: DateFieldSegment
} as const;

export type { DateFieldInputProps, DateFieldLabelProps, DateFieldRootProps, DateFieldSegmentProps };
