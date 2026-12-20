import CalendarHeader, { type CalendarHeaderProps } from '../../internal/calendar/CalendarHeader.svelte';
import CalendarHeading, { type CalendarHeadingProps } from '../../internal/calendar/CalendarHeading.svelte';
import CalendarPrevButton, { type CalendarPrevButtonProps } from '../../internal/calendar/CalendarPrevButton.svelte';
import CalendarNextButton, { type CalendarNextButtonProps } from '../../internal/calendar/CalendarNextButton.svelte';
import CalendarMonthSelect, { type CalendarMonthSelectProps } from '../../internal/calendar/CalendarMonthSelect.svelte';
import CalendarYearSelect, { type CalendarYearSelectProps } from '../../internal/calendar/CalendarYearSelect.svelte';
import CalendarGrid, { type CalendarGridProps } from '../../internal/calendar/CalendarGrid.svelte';
import CalendarGridHead, { type CalendarGridHeadProps } from '../../internal/calendar/CalendarGridHead.svelte';
import CalendarHeadCell, { type CalendarHeadCellProps } from '../../internal/calendar/CalendarHeadCell.svelte';
import CalendarGridBody, { type CalendarGridBodyProps } from '../../internal/calendar/CalendarGridBody.svelte';
import CalendarGridRow, { type CalendarGridRowProps } from '../../internal/calendar/CalendarGridRow.svelte';
import CalendarCell, { type CalendarCellProps } from '../../internal/calendar/CalendarCell.svelte';
import CalendarDay, { type CalendarDayProps } from '../../internal/calendar/CalendarDay.svelte';
import DateFieldInput, { type DateFieldInputProps } from '../../internal/date-time/DateFieldInput.svelte';
import DateFieldLabel, { type DateFieldLabelProps } from '../../internal/date-time/DateFieldLabel.svelte';
import DateFieldSegment, { type DateFieldSegmentProps } from '../../internal/date-time/DateFieldSegment.svelte';
import DatePickerArrow, { type DatePickerArrowProps } from '../../internal/date-time/DatePickerArrow.svelte';
import DatePickerClose, { type DatePickerCloseProps } from '../../internal/date-time/DatePickerClose.svelte';
import DatePickerContent, { type DatePickerContentProps } from '../../internal/date-time/DatePickerContent.svelte';
import DatePickerPortal, { type DatePickerPortalProps } from '../../internal/date-time/DatePickerPortal.svelte';
import DatePickerCalendar, { type DatePickerCalendarProps } from './DatePickerCalendar.svelte';
import DatePickerRoot, { type DatePickerRootProps } from './DatePickerRoot.svelte';
import DatePickerTrigger, { type DatePickerTriggerProps } from './DatePickerTrigger.svelte';

export const DatePicker = {
	Root: DatePickerRoot,
	Label: DateFieldLabel,
	Input: DateFieldInput,
	Segment: DateFieldSegment,
	Trigger: DatePickerTrigger,
	Portal: DatePickerPortal,
	Content: DatePickerContent,
	Arrow: DatePickerArrow,
	Close: DatePickerClose,
	Calendar: DatePickerCalendar,
	Header: CalendarHeader,
	Heading: CalendarHeading,
	PrevButton: CalendarPrevButton,
	NextButton: CalendarNextButton,
	MonthSelect: CalendarMonthSelect,
	YearSelect: CalendarYearSelect,
	Grid: CalendarGrid,
	GridHead: CalendarGridHead,
	HeadCell: CalendarHeadCell,
	GridBody: CalendarGridBody,
	GridRow: CalendarGridRow,
	Cell: CalendarCell,
	Day: CalendarDay
} as const;

export type DatePickerLabelProps = DateFieldLabelProps;
export type DatePickerInputProps = DateFieldInputProps;
export type DatePickerSegmentProps = DateFieldSegmentProps;
export type DatePickerHeaderProps = CalendarHeaderProps;
export type DatePickerHeadingProps = CalendarHeadingProps;
export type DatePickerPrevButtonProps = CalendarPrevButtonProps;
export type DatePickerNextButtonProps = CalendarNextButtonProps;
export type DatePickerMonthSelectProps = CalendarMonthSelectProps;
export type DatePickerYearSelectProps = CalendarYearSelectProps;
export type DatePickerGridProps = CalendarGridProps;
export type DatePickerGridHeadProps = CalendarGridHeadProps;
export type DatePickerHeadCellProps = CalendarHeadCellProps;
export type DatePickerGridBodyProps = CalendarGridBodyProps;
export type DatePickerGridRowProps = CalendarGridRowProps;
export type DatePickerCellProps = CalendarCellProps;
export type DatePickerDayProps = CalendarDayProps;

export type { DatePickerCalendarProps, DatePickerRootProps, DatePickerTriggerProps, DatePickerArrowProps, DatePickerCloseProps, DatePickerContentProps, DatePickerPortalProps };
