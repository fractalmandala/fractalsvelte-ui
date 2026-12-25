# Autocomplete demos

Every entry is one `PreviewStage` on `/components/autocomplete`, tagged `demo="<id>"`.

- `basic` — single-value autocomplete with live filtering, leading search icon, and clear button.

```svelte
<script>
	import { Autocomplete } from '@fractaldesign/fractalsvelte-ui/autocomplete';

	const items = [{ value: 'mango', label: 'Mango' }, { value: 'papaya', label: 'Papaya' }];
	let value = $state('');
	let search = $state('');
	const filtered = $derived(items.filter((i) => i.label.toLowerCase().includes(search.toLowerCase())));
</script>

<Autocomplete.Root type="single" bind:value={value} bind:inputValue={search} {items}>
	<Autocomplete.Input placeholder="Search tropical fruits..." />
	<Autocomplete.Portal>
		<Autocomplete.Content width="width-sm">
			<Autocomplete.Viewport>{#each filtered as item (item.value)}<Autocomplete.Item value={item.value} label={item.label} />{/each}</Autocomplete.Viewport>
		</Autocomplete.Content>
	</Autocomplete.Portal>
</Autocomplete.Root>
```

- `multiple` — multi-value tag picker accumulating selections in a bound array.

```svelte
<script>
	import { Autocomplete } from '@fractaldesign/fractalsvelte-ui/autocomplete';

	const items = [{ value: 'macos', label: 'macOS' }, { value: 'svelte5', label: 'Svelte 5' }];
	let tags = $state(['svelte5']);
	let search = $state('');
	const filtered = $derived(items.filter((i) => i.label.toLowerCase().includes(search.toLowerCase())));
</script>

<Autocomplete.Root type="multiple" bind:value={tags} bind:inputValue={search} {items}>
	<Autocomplete.Input placeholder="Filter stack tags..." />
	<Autocomplete.Portal>
		<Autocomplete.Content width="width-sm">
			<Autocomplete.Viewport>{#each filtered as item (item.value)}<Autocomplete.Item value={item.value} label={item.label} />{/each}</Autocomplete.Viewport>
		</Autocomplete.Content>
	</Autocomplete.Portal>
</Autocomplete.Root>
```

- `groups` — categorized suggestions under group headings with `Autocomplete.Arrow`.

```svelte
<script>
	import { Autocomplete } from '@fractaldesign/fractalsvelte-ui/autocomplete';

	const items = [{ value: 'dialog', label: 'Dialog' }, { value: 'select', label: 'Select' }];
	let value = $state('');
</script>

<Autocomplete.Root type="single" bind:value={value} {items}>
	<Autocomplete.Input placeholder="Jump to component..." />
	<Autocomplete.Portal>
		<Autocomplete.Content width="width-sm">
			<Autocomplete.Arrow />
			<Autocomplete.Viewport>
				<Autocomplete.Group>
					<Autocomplete.GroupHeading>Overlays</Autocomplete.GroupHeading>
					<Autocomplete.Item value="dialog" label="Dialog" />
				</Autocomplete.Group>
			</Autocomplete.Viewport>
		</Autocomplete.Content>
	</Autocomplete.Portal>
</Autocomplete.Root>
```

- `empty-state` — `Autocomplete.Empty` row shown when no suggestion matches the typed text.

```svelte
<script>
	import { Autocomplete } from '@fractaldesign/fractalsvelte-ui/autocomplete';

	const items = [{ value: 'otter', label: 'Otter' }, { value: 'quokka', label: 'Quokka' }];
	let value = $state('');
	let search = $state('');
	const filtered = $derived(items.filter((i) => i.label.toLowerCase().includes(search.toLowerCase())));
</script>

<Autocomplete.Root type="single" bind:value={value} bind:inputValue={search} {items}>
	<Autocomplete.Input placeholder="Search cute animals..." />
	<Autocomplete.Portal>
		<Autocomplete.Content width="width-sm">
			<Autocomplete.Viewport>
				{#if filtered.length === 0}<Autocomplete.Empty>Nothing matches "{search}"</Autocomplete.Empty>{/if}
				{#each filtered as item (item.value)}<Autocomplete.Item value={item.value} label={item.label} />{/each}
			</Autocomplete.Viewport>
		</Autocomplete.Content>
	</Autocomplete.Portal>
</Autocomplete.Root>
```
