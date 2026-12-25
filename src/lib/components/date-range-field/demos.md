# DateRangeField demos

Every entry is one `PreviewStage` on `/components/date-range-field`, tagged `demo="<id>"`.

- `basic-range` — start and end segment inputs with a live range readout.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateRangeField } from '@fractaldesign/fractalsvelte-ui/date-range-field';

	let range = $state({ start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 15) });
</script>

<DateRangeField.Root bind:value={range}>
	<DateRangeField.Label>Stay</DateRangeField.Label>
	<DateRangeField.Input type="start" />
	<DateRangeField.Input type="end" />
</DateRangeField.Root>

<p>Range: {range.start} → {range.end}</p>
```

- `validation-bounds` — min and max dates that mark an out of range value invalid.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateRangeField } from '@fractaldesign/fractalsvelte-ui/date-range-field';
</script>

<DateRangeField.Root
	value={{ start: new CalendarDate(2025, 1, 1), end: new CalendarDate(2025, 1, 5) }}
	minValue={new CalendarDate(2026, 1, 1)}
	maxValue={new CalendarDate(2026, 12, 31)}
>
	<DateRangeField.Label>2026 only</DateRangeField.Label>
	<DateRangeField.Input type="start" />
	<DateRangeField.Input type="end" />
</DateRangeField.Root>
```

- `disabled-and-readonly` — disabled and readonly range fields.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateRangeField } from '@fractaldesign/fractalsvelte-ui/date-range-field';

	const range = { start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 15) };
</script>

<DateRangeField.Root value={range} disabled>
	<DateRangeField.Input type="start" />
	<DateRangeField.Input type="end" />
</DateRangeField.Root>
<DateRangeField.Root value={range} readonly>
	<DateRangeField.Input type="start" />
	<DateRangeField.Input type="end" />
</DateRangeField.Root>
```
