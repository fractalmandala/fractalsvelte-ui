# Tag demos

Every entry is one `PreviewStage` on `/components/tag`, tagged `demo="<id>"`.

- `tones` — a row of display chips across the `tone` and `variant` axes, with a leading icon.

```svelte
<script>
	import { luRocket } from '@fractaldesign/icons/lucide';
	import { Tag } from '@fractaldesign/fractalsvelte-ui/tag';
</script>

<Tag.Root label="Stack" gap="gap-sm">
	<Tag.Item value="svelte" tone="info" icon={luRocket} />
	<Tag.Item value="rust" tone="warning" />
	<Tag.Item value="gpui" tone="success" />
	<Tag.Item value="plain" label="no tone" variant="outline" />
	<Tag.Item value="locked" label="locked" tone="danger" disabled />
</Tag.Root>
```

- `removable` — chips backed by a state array; the `.tag-remove` button drops them and the readout follows.

```svelte
<script>
	import { Tag } from '@fractaldesign/fractalsvelte-ui/tag';

	let files = $state(['gate.ts', 'fold.ts', 'registry.mjs']);

	function removeFile(name) {
		files = files.filter((file) => file !== name);
	}
</script>

<Tag.Root label="Build files" gap="gap-sm">
	{#each files as file (file)}
		<Tag.Item value={file} removable removeLabel={`Drop ${file}`} onRemove={removeFile} />
	{/each}
</Tag.Root>

<p>{files.length} tags in the row</p>
```

- `selectable` — `selectable` chips as real `aria-pressed` buttons carrying `data-selected`, across size and shape rungs.

```svelte
<script>
	import { Tag } from '@fractaldesign/fractalsvelte-ui/tag';

	let svelteOn = $state(true);
	let rustOn = $state(false);
</script>

<Tag.Root label="Signals" gap="gap-sm">
	<Tag.Item value="svelte" selectable bind:selected={svelteOn} />
	<Tag.Item value="rust" selectable bind:selected={rustOn} size="h-xs" shape="round" />
	<Tag.Item value="gpui" selectable size="h-lg" shape="modern" />
</Tag.Root>

<p>selected: {svelteOn}, {rustOn}</p>
```

- `grouped` — `Tag.Group` sections labelling two independent rows, one disabled and one heading-less.

```svelte
<script>
	import { Tag } from '@fractaldesign/fractalsvelte-ui/tag';
</script>

<Tag.Group label="Runtime" count={3}>
	<Tag.Root gap="gap-sm" size="h-sm">
		<Tag.Item value="bun" />
		<Tag.Item value="node" />
		<Tag.Item value="deno" tone="warning" />
	</Tag.Root>
</Tag.Group>

<Tag.Group label="Locked queue" heading={false}>
	<Tag.Root gap="gap-sm" disabled>
		<Tag.Item value="paused" />
		<Tag.Item value="queued" />
	</Tag.Root>
</Tag.Group>
```
