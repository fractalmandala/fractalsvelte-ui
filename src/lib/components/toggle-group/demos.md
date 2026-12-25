# Toggle Group demos

Every entry is one `PreviewStage` on `/components/toggle-group`, tagged `demo="<id>"`.

- `single` — `type="single"` alignment picker with live selected value badge.

```svelte
<script>
	import { ToggleGroup } from '@fractaldesign/fractalsvelte-ui/toggle-group';
	let alignment = $state('left');
</script>

<ToggleGroup.Root type="single" bind:value={alignment}>
	<ToggleGroup.Item value="left" size="h-bs">Left</ToggleGroup.Item>
	<ToggleGroup.Item value="center" size="h-bs">Center</ToggleGroup.Item>
	<ToggleGroup.Item value="right" size="h-bs">Right</ToggleGroup.Item>
</ToggleGroup.Root>
<p>Selected: {alignment || 'None'}</p>
```

- `multiple` — `type="multiple"` formatting bar with Select All and Clear actions.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { ToggleGroup } from '@fractaldesign/fractalsvelte-ui/toggle-group';
	let formats = $state(['bold']);
</script>

<ToggleGroup.Root type="multiple" bind:value={formats}>
	<ToggleGroup.Item value="bold" size="h-bs">Bold</ToggleGroup.Item>
	<ToggleGroup.Item value="italic" size="h-bs">Italic</ToggleGroup.Item>
	<ToggleGroup.Item value="underline" size="h-bs">Underline</ToggleGroup.Item>
</ToggleGroup.Root>
<Button.Root size="h-bs" variant="outline" onclick={() => (formats = ['bold', 'italic', 'underline'])}>
	Select All
</Button.Root>
<Button.Root size="h-bs" variant="outline" onclick={() => (formats = [])}>Clear</Button.Root>
```

- `orientations` — horizontal and vertical toggle groups shown side by side.

```svelte
<script>
	import { ToggleGroup } from '@fractaldesign/fractalsvelte-ui/toggle-group';
	let horizontal = $state('left');
	let vertical = $state('center');
</script>

<ToggleGroup.Root type="single" bind:value={horizontal} orientation="horizontal">
	<ToggleGroup.Item value="left">Left</ToggleGroup.Item>
	<ToggleGroup.Item value="right">Right</ToggleGroup.Item>
</ToggleGroup.Root>

<ToggleGroup.Root type="single" bind:value={vertical} orientation="vertical">
	<ToggleGroup.Item value="top">Top</ToggleGroup.Item>
	<ToggleGroup.Item value="bottom">Bottom</ToggleGroup.Item>
</ToggleGroup.Root>
```

- `disabled` — whole-group disabled and single-item disabled states side by side.

```svelte
<script>
	import { ToggleGroup } from '@fractaldesign/fractalsvelte-ui/toggle-group';
</script>

<ToggleGroup.Root type="single" value="center" disabled>
	<ToggleGroup.Item value="left">Left</ToggleGroup.Item>
	<ToggleGroup.Item value="center">Center</ToggleGroup.Item>
</ToggleGroup.Root>

<ToggleGroup.Root type="single" value="left">
	<ToggleGroup.Item value="left">Left</ToggleGroup.Item>
	<ToggleGroup.Item value="center" disabled>Center</ToggleGroup.Item>
</ToggleGroup.Root>
```
