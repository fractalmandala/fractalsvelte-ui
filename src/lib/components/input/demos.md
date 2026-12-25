# Input Demos

- `basic` — Controlled input with placeholder and invalid state.

```svelte
<script>
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';

	let query = $state('');
</script>

<Input.Root bind:value={query} placeholder="Search library..." />
<Input.Root value="invalid-slug!" invalid />
```

- `sizes` — Input height rungs.

```svelte
<script>
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
</script>

<Input.Root size="h-md" placeholder="h-md" />
<Input.Root size="h-lg" placeholder="h-lg" />
<Input.Root size="h-xl" placeholder="h-xl" />
```
