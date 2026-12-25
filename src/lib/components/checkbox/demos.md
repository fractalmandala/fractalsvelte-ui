# Checkbox demos

Every entry is one `PreviewStage` on `/components/checkbox`, tagged `demo="<id>"`.

- `states` — unchecked, checked, indeterminate, and disabled checkboxes.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
	let checked = $state(false);
	let mixed = $state(true);
</script>

<Checkbox.Root bind:checked={checked} />
<Checkbox.Root bind:indeterminate={mixed} />
<Checkbox.Root checked disabled />
```

- `sizes` — `h-sm`, `h-md`, and `h-bs` box sizes side by side.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
</script>

<Checkbox.Root size="h-sm" checked />
<Checkbox.Root size="h-md" checked />
<Checkbox.Root size="h-bs" checked />
```

- `shapes` — all 5 corner shapes from `rect` to `round`.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
</script>

<Checkbox.Root shape="rect" checked />
<Checkbox.Root shape="mincurved" checked />
<Checkbox.Root shape="modern" checked />
<Checkbox.Root shape="curved" checked />
<Checkbox.Root shape="round" checked />
```

- `group-orientations` — `Checkbox.Group` rendered vertically and horizontally with `Checkbox.GroupLabel` and a shared `string[]` value.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
	let selected = $state(['alerts', 'audit']);
</script>

<Checkbox.Group bind:value={selected} orientation="vertical">
	<Checkbox.GroupLabel>Vertical group</Checkbox.GroupLabel>
	<Checkbox.Root value="alerts" />
	<Checkbox.Root value="backups" />
</Checkbox.Group>
<Checkbox.Group bind:value={selected} orientation="horizontal" gap="gap-bs">
	<Checkbox.Root value="audit" />
</Checkbox.Group>
```

- `group-disabled` — group-level `disabled` locking every child checkbox at once.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
</script>

<Checkbox.Group value={['alerts']} orientation="horizontal" gap="gap-bs" disabled>
	<Checkbox.Root value="alerts" />
	<Checkbox.Root value="backups" />
	<Checkbox.Root value="audit" />
</Checkbox.Group>
```
