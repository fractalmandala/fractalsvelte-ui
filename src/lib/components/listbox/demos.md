# Listbox demos

Every entry is one `PreviewStage` on `/components/listbox`, tagged `demo="<id>"`.

- `single` — inline single-select listbox with keyboard highlight, follow-focus selection and a `Listbox.Value` readout.

```svelte
<script>
	import { Listbox } from '@fractaldesign/fractalsvelte-ui/listbox';
	let framework = $state('sveltekit');
</script>

<Listbox.Root bind:value={framework} label="Framework">
	<Listbox.Value placeholder="Nothing selected yet" />
	<Listbox.Item value="sveltekit" label="SvelteKit" />
	<Listbox.Item value="astro" label="Astro" />
	<Listbox.Item value="remix" label="Remix" />
</Listbox.Root>
```

- `multiple` — multi-select listbox using additive clicks, Shift+Arrow range extension and Ctrl+A select-all.

```svelte
<script>
	import { Listbox } from '@fractaldesign/fractalsvelte-ui/listbox';
	let dependencies = $state(['fractalstyler', 'bits-ui']);
</script>

<Listbox.Root type="multiple" bind:value={dependencies} label="Dependencies" selectOnFocus={false}>
	<Listbox.Item value="fractalstyler" label="fractalstyler" />
	<Listbox.Item value="icons" label="icons" />
	<Listbox.Item value="bits-ui" label="bits-ui" />
	<Listbox.Item value="runed" label="runed" />
</Listbox.Root>
```

- `grouped` — option groups with `Listbox.GroupHeading`, a `Listbox.Separator` and per-group labelling.

```svelte
<script>
	import { Listbox } from '@fractaldesign/fractalsvelte-ui/listbox';
	let region = $state('eu-west');
</script>

<Listbox.Root bind:value={region} label="Deployment region">
	<Listbox.Group>
		<Listbox.GroupHeading>Americas</Listbox.GroupHeading>
		<Listbox.Item value="us-east" label="US East" />
	</Listbox.Group>
	<Listbox.Separator />
	<Listbox.Group label="Europe">
		<Listbox.Item value="eu-west" label="Europe (Ireland)" />
	</Listbox.Group>
</Listbox.Root>
```

- `custom-rows` — `leading`, `trailing` and `children` row slots for icons, meta text and rich bodies.

```svelte
<script>
	import { Listbox } from '@fractaldesign/fractalsvelte-ui/listbox';
	let node = $state('edge-01');
</script>

<Listbox.Root bind:value={node} label="Build nodes">
	<Listbox.Item value="edge-01" label="edge-01">
		{#snippet leading(state)}
			<span class={state.selected ? 'text-theme' : 'text-muted'}>edge</span>
		{/snippet}
		{#snippet trailing(state)}
			<span>32 GB</span>
		{/snippet}
	</Listbox.Item>
</Listbox.Root>
```

- `states` — disabled listbox, disabled options, empty state and an unstyled bounded viewport.

```svelte
<script>
	import { Listbox } from '@fractaldesign/fractalsvelte-ui/listbox';
</script>

<Listbox.Root disabled label="Locked region picker">
	<Listbox.Item value="a" label="Locked option" />
	<Listbox.Item value="b" label="Another locked option" disabled />
</Listbox.Root>

<Listbox.Root label="Empty listbox" maxHeight="none" shape="rect">
	<Listbox.Empty text="No options" />
</Listbox.Root>
```
