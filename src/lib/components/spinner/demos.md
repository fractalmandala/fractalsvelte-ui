# Spinner Demos

- `sizes` — Spinner height rungs from `h-xs` to `h-xl`.

```svelte
<script>
	import { Spinner } from '@fractaldesign/fractalsvelte-ui/spinner';
</script>

<Spinner.Root size="h-xs" />
<Spinner.Root size="h-sm" />
<Spinner.Root size="h-md" />
<Spinner.Root size="h-lg" />
<Spinner.Root size="h-xl" />
```

- `tones` — Spinner text color tones.

```svelte
<script>
	import { Spinner } from '@fractaldesign/fractalsvelte-ui/spinner';
</script>

<Spinner.Root textColor="text-primary" />
<Spinner.Root textColor="text-muted" />
<Spinner.Root textColor="text-info" />
<Spinner.Root textColor="text-success" />
<Spinner.Root textColor="text-danger" />
```
