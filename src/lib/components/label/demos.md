# Label demos

Every entry is one `PreviewStage` on `/components/label`, tagged `demo="<id>"`.

- `sizes` — every text size rung from `text-xs` to `text-3xl`.

```svelte
<script>
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	const sizes = ['text-xs', 'text-sm', 'text-md', 'text-bs', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl'];
</script>

{#each sizes as textSize (textSize)}
	<Label.Root {textSize}>{textSize}</Label.Root>
{/each}
```

- `colors-and-tones` — semantic text colors and all 5 status tones side by side.

```svelte
<script>
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	const colors = [
		'text-primary',
		'text-secondary',
		'text-muted',
		'text-neutral',
		'text-info',
		'text-success',
		'text-warning',
		'text-danger'
	];
</script>

{#each colors as textColor (textColor)}
	<Label.Root textSize="text-md" {textColor}>{textColor}</Label.Root>
{/each}
```

- `control-pairing` — checkbox paired with `Label.Root` via `for` and `id`.

```svelte
<script>
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	let agreed = $state(true);
</script>

<Checkbox.Root id="agree" bind:checked={agreed} />
<Label.Root for="agree" textSize="text-md">Enable weekly summaries</Label.Root>
```
