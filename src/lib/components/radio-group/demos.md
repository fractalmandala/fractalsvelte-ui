# Radio Group demos

Every entry is one `PreviewStage` on `/components/radio-group`, tagged `demo="<id>"`.

- `orientations` — vertical and non-wrapping horizontal radio groups side by side.

```svelte
<script>
	import { RadioGroup } from '@fractaldesign/fractalsvelte-ui/radio-group';

	let plan = $state('pro');
</script>

<RadioGroup.Root bind:value={plan} orientation="vertical" gap="gap-sm">
	<RadioGroup.Item value="starter" />
	<RadioGroup.Item value="pro" />
</RadioGroup.Root>
<RadioGroup.Root bind:value={plan} orientation="horizontal" gap="gap-bs">
	<RadioGroup.Item value="team" />
	<RadioGroup.Item value="pro" />
</RadioGroup.Root>
```

- `sizes` — `h-sm`, `h-md`, and `h-bs` radio indicators side by side.

```svelte
<script>
	import { RadioGroup } from '@fractaldesign/fractalsvelte-ui/radio-group';

	let plan = $state('h-md');
</script>

<RadioGroup.Root bind:value={plan} orientation="horizontal" gap="gap-xl">
	<RadioGroup.Item value="h-sm" size="h-sm" />
	<RadioGroup.Item value="h-md" size="h-md" />
	<RadioGroup.Item value="h-bs" size="h-bs" />
</RadioGroup.Root>
```

- `disabled` — whole-group disabled and single-item disabled states.

```svelte
<script>
	import { RadioGroup } from '@fractaldesign/fractalsvelte-ui/radio-group';
</script>

<RadioGroup.Root value="pro" disabled gap="gap-sm">
	<RadioGroup.Item value="starter" />
	<RadioGroup.Item value="pro" />
</RadioGroup.Root>

<RadioGroup.Root value="west" gap="gap-sm">
	<RadioGroup.Item value="west" />
	<RadioGroup.Item value="east" disabled />
</RadioGroup.Root>
```
