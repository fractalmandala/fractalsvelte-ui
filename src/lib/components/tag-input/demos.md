# Tag Input demos

Every entry is one `PreviewStage` on `/components/tag-input`, tagged `demo="<id>"`.

- `basic` — bindable tag list with a live readout of the committed values.

```svelte
<script>
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';

	let tags = $state(['svelte', 'fractalstyler']);
</script>

<TagInput.Root bind:value={tags} placeholder="Add a framework" aria-label="Frameworks" />
<p>{tags.length > 0 ? tags.join(', ') : 'None'}</p>
```

- `limits` — `max` cap and case-insensitive duplicate rejection with announcements.

```svelte
<script>
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';

	let tags = $state(['urgent']);
</script>

<TagInput.Root bind:value={tags} max={3} allowDuplicates={false} placeholder="Up to three tags" aria-label="Capped tags" />
```

- `tones` — tag chip fills across the five semantic tones.

```svelte
<script>
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';
</script>

<TagInput.Root value={['neutral']} tone="neutral" disabled aria-label="Neutral tone" />
<TagInput.Root value={['info']} tone="info" disabled aria-label="Info tone" />
<TagInput.Root value={['success']} tone="success" disabled aria-label="Success tone" />
<TagInput.Root value={['warning']} tone="warning" disabled aria-label="Warning tone" />
<TagInput.Root value={['danger']} tone="danger" disabled aria-label="Danger tone" />
```

- `sizes` — field frames at `h-md`, `h-lg` and `h-xl` with matching chips.

```svelte
<script>
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';
</script>

<TagInput.Root value={['compact']} size="h-md" disabled aria-label="Medium field" />
<TagInput.Root value={['compact']} size="h-lg" disabled aria-label="Large field" />
<TagInput.Root value={['compact']} size="h-xl" disabled aria-label="Extra large field" />
```

- `states` — disabled and invalid fields side by side.

```svelte
<script>
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';

	let invalidTags = $state(['bad-slug!']);
</script>

<TagInput.Root value={['locked']} disabled aria-label="Disabled tags" />
<TagInput.Root bind:value={invalidTags} invalid aria-label="Invalid tags" />
```
