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
import RangeCalendarCell, { type RangeCalendarCellProps } from '../../internal/calendar/RangeCalendarCell.svelte';
import RangeCalendarDay, { type RangeCalendarDayProps } from '../../internal/calendar/RangeCalendarDay.svelte';
import DateRangeFieldInput, { type DateRangeFieldInputProps } from '../../internal/date-time/DateRangeFieldInput.svelte';
import DateRangeFieldLabel, { type DateRangeFieldLabelProps } from '../../internal/date-time/DateRangeFieldLabel.svelte';
import DateFieldSegment, { type DateFieldSegmentProps } from '../../internal/date-time/DateFieldSegment.svelte';
import DatePickerArrow, { type DatePickerArrowProps } from '../../internal/date-time/DatePickerArrow.svelte';
import DatePickerClose, { type DatePickerCloseProps } from '../../internal/date-time/DatePickerClose.svelte';
import DatePickerContent, { type DatePickerContentProps } from '../../internal/date-time/DatePickerContent.svelte';
import DatePickerPortal, { type DatePickerPortalProps } from '../../internal/date-time/DatePickerPortal.svelte';
import DateRangePickerCalendar, { type DateRangePickerCalendarProps } from './DateRangePickerCalendar.svelte';
import DateRangePickerRoot, { type DateRangePickerRootProps } from './DateRangePickerRoot.svelte';
import DateRangePickerTrigger, { type DateRangePickerTriggerProps } from './DateRangePickerTrigger.svelte';

export const DateRangePicker = {
	Root: DateRangePickerRoot,
	Label: DateRangeFieldLabel,
	Input: DateRangeFieldInput,
	Segment: DateFieldSegment,
	Trigger: DateRangePickerTrigger,
	Portal: DatePickerPortal,
	Content: DatePickerContent,
	Arrow: DatePickerArrow,
	Close: DatePickerClose,
	Calendar: DateRangePickerCalendar,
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
	Cell: RangeCalendarCell,
	Day: RangeCalendarDay
} as const;

export type DateRangePickerLabelProps = DateRangeFieldLabelProps;
export type DateRangePickerInputProps = DateRangeFieldInputProps;
export type DateRangePickerSegmentProps = DateFieldSegmentProps;
export type DateRangePickerPortalProps = DatePickerPortalProps;
export type DateRangePickerContentProps = DatePickerContentProps;
export type DateRangePickerArrowProps = DatePickerArrowProps;
export type DateRangePickerCloseProps = DatePickerCloseProps;
export type DateRangePickerHeaderProps = CalendarHeaderProps;
export type DateRangePickerHeadingProps = CalendarHeadingProps;
export type DateRangePickerPrevButtonProps = CalendarPrevButtonProps;
export type DateRangePickerNextButtonProps = CalendarNextButtonProps;
export type DateRangePickerMonthSelectProps = CalendarMonthSelectProps;
export type DateRangePickerYearSelectProps = CalendarYearSelectProps;
export type DateRangePickerGridProps = CalendarGridProps;
export type DateRangePickerGridHeadProps = CalendarGridHeadProps;
export type DateRangePickerHeadCellProps = CalendarHeadCellProps;
export type DateRangePickerGridBodyProps = CalendarGridBodyProps;
export type DateRangePickerGridRowProps = CalendarGridRowProps;
export type DateRangePickerCellProps = RangeCalendarCellProps;
export type DateRangePickerDayProps = RangeCalendarDayProps;

export type { DateRangePickerCalendarProps, DateRangePickerRootProps, DateRangePickerTriggerProps };
