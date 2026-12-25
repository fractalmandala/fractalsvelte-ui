# SearchField demos

Every entry is one `PreviewStage` on `/components/search-field`, tagged `demo="<id>"`.

- `basic` — Controlled search field with live value readout.

```svelte
<script>
	import { SearchField } from '@fractaldesign/fractalsvelte-ui/search-field';

	let query = $state('');
</script>

<SearchField.Root bind:value={query} placeholder="Search library..." />
```

- `states` — Loading, disabled, and invalid variants of the field.

```svelte
<script>
	import { SearchField } from '@fractaldesign/fractalsvelte-ui/search-field';

	let busyQuery = $state('bits');
	let busy = $state(true);
</script>

<SearchField.Root bind:value={busyQuery} loading={busy} placeholder="Debounced search..." />
<SearchField.Root value="frozen" disabled placeholder="Locked..." />
<SearchField.Root value="bad input!" invalid placeholder="Slug..." />
```

- `sizes` — Height rungs from `h-md` to `h-xl` plus a shortcut hint chip.

```svelte
<script>
	import { SearchField } from '@fractaldesign/fractalsvelte-ui/search-field';

	let mdQuery = $state('h-md');
	let lgQuery = $state('h-lg');
</script>

<SearchField.Root bind:value={mdQuery} size="h-md" />
<SearchField.Root bind:value={lgQuery} size="h-lg" shortcut="⌘K" />
<SearchField.Root size="h-xl" shortcut="⌘K" placeholder="Empty shows the hint" />
```

- `submit` — Enter-to-submit callback with an event log.

```svelte
<script>
	import { SearchField } from '@fractaldesign/fractalsvelte-ui/search-field';

	let query = $state('');

	function handleSubmit(next) {
		console.log(next);
	}
</script>

<SearchField.Root bind:value={query} onsubmit={handleSubmit} placeholder="Query to run, press Enter..." />
```
