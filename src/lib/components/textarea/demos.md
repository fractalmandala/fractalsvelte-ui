# Textarea Demos

- `basic` — Controlled multi-line textarea with invalid state.

```svelte
<script>
	import { Textarea } from '@fractaldesign/fractalsvelte-ui/textarea';

	let bio = $state('');
</script>

<Textarea.Root bind:value={bio} rows={3} placeholder="Write a short bio..." />

<Textarea.Root value="Over the limit" invalid rows={3} />
```
