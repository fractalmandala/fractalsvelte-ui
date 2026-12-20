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
import CalendarRoot, { type CalendarRootProps } from './CalendarRoot.svelte';

export const Calendar = {
	Root: CalendarRoot,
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

export type {
	CalendarRootProps,
	CalendarHeaderProps,
	CalendarHeadingProps,
	CalendarPrevButtonProps,
	CalendarNextButtonProps,
	CalendarMonthSelectProps,
	CalendarYearSelectProps,
	CalendarGridProps,
	CalendarGridHeadProps,
	CalendarHeadCellProps,
	CalendarGridBodyProps,
	CalendarGridRowProps,
	CalendarCellProps,
	CalendarDayProps
};
