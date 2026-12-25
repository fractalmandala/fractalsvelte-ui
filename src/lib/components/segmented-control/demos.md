# Segmented Control demos

Every entry is one `PreviewStage` on `/components/segmented-control`, tagged `demo="<id>"`.

- `basic` — single-choice view switcher with a live readout of the active segment.

```svelte
<script>
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
	let view = $state('list');
</script>

<span>Active view: {view || 'None'}</span>
<SegmentedControl.Root bind:value={view}>
	<SegmentedControl.Item value="list">List</SegmentedControl.Item>
	<SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
	<SegmentedControl.Item value="table">Table</SegmentedControl.Item>
</SegmentedControl.Root>
```

- `icon-segments` — icon-only square segments named through `aria-label`.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luLayoutGrid, luList } from '@fractaldesign/icons/lucide';
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
	let density = $state('h-md');
</script>

<SegmentedControl.Root bind:value={density}>
	<SegmentedControl.Item value="h-sm" iconOnly aria-label="Compact density">
		<Icon icon={luList} size={15} />
	</SegmentedControl.Item>
	<SegmentedControl.Item value="h-lg" iconOnly aria-label="Comfortable density">
		<Icon icon={luLayoutGrid} size={15} />
	</SegmentedControl.Item>
</SegmentedControl.Root>
```

- `sizes` — height rungs from `h-sm` to `h-lg` stacked side by side.

```svelte
<script>
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
</script>

<SegmentedControl.Root value="a">
	<SegmentedControl.Item value="a" size="h-sm">Alpha</SegmentedControl.Item>
	<SegmentedControl.Item value="b" size="h-sm">Beta</SegmentedControl.Item>
</SegmentedControl.Root>
<SegmentedControl.Root value="a">
	<SegmentedControl.Item value="a" size="h-lg" textSize="text-md">Alpha</SegmentedControl.Item>
	<SegmentedControl.Item value="b" size="h-lg" textSize="text-md">Beta</SegmentedControl.Item>
</SegmentedControl.Root>
```

- `vertical` — `orientation="vertical"` track next to its horizontal twin.

```svelte
<script>
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
	let side = $state('top');
</script>

<SegmentedControl.Root bind:value={side} orientation="vertical">
	<SegmentedControl.Item value="top">Top</SegmentedControl.Item>
	<SegmentedControl.Item value="middle">Middle</SegmentedControl.Item>
	<SegmentedControl.Item value="bottom">Bottom</SegmentedControl.Item>
</SegmentedControl.Root>
<SegmentedControl.Root value="left">
	<SegmentedControl.Item value="left">Left</SegmentedControl.Item>
	<SegmentedControl.Item value="right">Right</SegmentedControl.Item>
</SegmentedControl.Root>
```

- `disabled` — whole-control disabled compared with one disabled segment.

```svelte
<script>
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
</script>

<SegmentedControl.Root value="monthly" disabled>
	<SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
	<SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
</SegmentedControl.Root>
<SegmentedControl.Root value="weekly">
	<SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
	<SegmentedControl.Item value="monthly" disabled>Monthly</SegmentedControl.Item>
</SegmentedControl.Root>
```
