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
import RangeCalendarRoot, { type RangeCalendarRootProps } from './RangeCalendarRoot.svelte';

export const RangeCalendar = {
	Root: RangeCalendarRoot,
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

export type RangeCalendarHeaderProps = CalendarHeaderProps;
export type RangeCalendarHeadingProps = CalendarHeadingProps;
export type RangeCalendarPrevButtonProps = CalendarPrevButtonProps;
export type RangeCalendarNextButtonProps = CalendarNextButtonProps;
export type RangeCalendarMonthSelectProps = CalendarMonthSelectProps;
export type RangeCalendarYearSelectProps = CalendarYearSelectProps;
export type RangeCalendarGridProps = CalendarGridProps;
export type RangeCalendarGridHeadProps = CalendarGridHeadProps;
export type RangeCalendarHeadCellProps = CalendarHeadCellProps;
export type RangeCalendarGridBodyProps = CalendarGridBodyProps;
export type RangeCalendarGridRowProps = CalendarGridRowProps;

export type {
	RangeCalendarRootProps,
	RangeCalendarCellProps,
	RangeCalendarDayProps
};
