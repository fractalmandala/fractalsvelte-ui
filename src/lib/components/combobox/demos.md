# Combobox demos

Every entry is one `PreviewStage` on `/components/combobox`, tagged `demo="<id>"`.

- `searchable-single` — live text-filtered single-option autocomplete combobox.

```svelte
<script>
	import { Combobox } from '@fractaldesign/fractalsvelte-ui/combobox';
	const fruits = [{ value: 'mango', label: 'Mango' }, { value: 'guava', label: 'Guava' }];
	let value = $state('');
</script>

<Combobox.Root type="single" bind:value={value} items={fruits}>
	<Combobox.Input placeholder="Search tropical fruits..." />
	<Combobox.Trigger iconOnly aria-label="Toggle fruit options" />
	<Combobox.Portal>
		<Combobox.Content width="width-sm">
			<Combobox.Viewport>
				<Combobox.Item value="mango" label="Mango" />
				<Combobox.Item value="guava" label="Guava" />
			</Combobox.Viewport>
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
```

- `multiple` — multi-selection searchable combobox accumulating active values in an array.

```svelte
<script>
	import { Combobox } from '@fractaldesign/fractalsvelte-ui/combobox';
	const tags = [{ value: 'macos', label: 'macOS' }, { value: 'svelte5', label: 'Svelte 5' }];
	let selected = $state(['svelte5']);
</script>

<Combobox.Root type="multiple" bind:value={selected} items={tags}>
	<Combobox.Input placeholder="Filter stack tags..." />
	<Combobox.Trigger iconOnly aria-label="Toggle stack tags" />
	<Combobox.Portal>
		<Combobox.Content width="width-sm">
			<Combobox.Viewport>
				<Combobox.Item value="macos" label="macOS" />
				<Combobox.Item value="svelte5" label="Svelte 5" />
			</Combobox.Viewport>
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
```

- `groups` — categorized search results grouped under headings with `Combobox.Arrow`.

```svelte
<script>
	import { Combobox } from '@fractaldesign/fractalsvelte-ui/combobox';

	let value = $state('combobox');
</script>

<Combobox.Root type="single" bind:value={value}>
	<Combobox.Input placeholder="Jump to component..." />
	<Combobox.Trigger iconOnly aria-label="Toggle components" />
	<Combobox.Portal>
		<Combobox.Content>
			<Combobox.Arrow />
			<Combobox.Viewport>
				<Combobox.Group>
					<Combobox.GroupHeading>Inputs</Combobox.GroupHeading>
					<Combobox.Item value="combobox" label="Combobox" />
				</Combobox.Group>
			</Combobox.Viewport>
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { Combobox } from '@fractaldesign/fractalsvelte-ui/combobox';

	let value = $state('glass');
</script>

<Combobox.Root type="single" bind:value={value}>
	<Combobox.Trigger>Choose overlay</Combobox.Trigger>
	<Combobox.Portal>
		<Combobox.Content surface="paneled" width="width-md">
			<Combobox.Viewport>
				<Combobox.Item value="elevated" label="Elevated" />
				<Combobox.Item value="glass" label="Glass" />
			</Combobox.Viewport>
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
```
