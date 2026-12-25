# Button demos

Every entry is one `PreviewStage` on `/components/button`, tagged `demo="<id>"`.

- `variants` — all 11 variants side by side.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { VARIANTS } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each VARIANTS as variant}
	<Button.Root {variant}>{variant}</Button.Root>
{/each}
```

- `sizes` — every height step from `h-xs` to `h-3xl`.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { SIZES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each SIZES as size}
	<Button.Root {size}>{size}</Button.Root>
{/each}
```

- `shapes` — every corner shape.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { CONTROL_SHAPES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each CONTROL_SHAPES as shape}
	<Button.Root {shape}>{shape}</Button.Root>
{/each}
```

- `tones` — all 5 tones: neutral, info, success, warning, danger.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each TONES as tone}
	<Button.Root {tone}>{tone}</Button.Root>
{/each}
```

- `disabled` — enabled and disabled buttons per variant.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Button.Root variant="primary">Save</Button.Root>
<Button.Root variant="primary" disabled>Save</Button.Root>
<Button.Root variant="outline">Cancel</Button.Root>
<Button.Root variant="outline" disabled>Cancel</Button.Root>
```

- `anchor` — a button rendered as a link through `href`.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Button.Root href="/components/dialog">Go to Dialog</Button.Root>
<Button.Root href="/components/tabs" variant="outline">Go to Tabs</Button.Root>
<Button.Root href="/components/switch" variant="link">Go to Switch</Button.Root>
```

- `loading-lock` — a Promise-returning `onclick` locking the button until it settles.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	async function deploy() {
		await new Promise((resolve) => setTimeout(resolve, 1200));
	}
</script>

<Button.Root variant="themed" onclick={deploy}>Publish Package</Button.Root>
```

- `groups` — `Button.Group` in horizontal and vertical orientation.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Button.Group orientation="horizontal">
	<Button.Root variant="outline">Left</Button.Root>
	<Button.Root variant="outline">Right</Button.Root>
</Button.Group>
<Button.Group orientation="vertical">
	<Button.Root variant="secondary">Top</Button.Root>
	<Button.Root variant="secondary">Bottom</Button.Root>
</Button.Group>
```

- `icon-buttons` — square `iconOnly` buttons across sizes and variants.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luPlus, luTrash2 } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Button.Root iconOnly size="h-sm" variant="outline" aria-label="Add item"><Icon icon={luPlus} /></Button.Root>
<Button.Root iconOnly variant="ghost" aria-label="Add item"><Icon icon={luPlus} /></Button.Root>
<Button.Root iconOnly variant="danger" aria-label="Delete item"><Icon icon={luTrash2} /></Button.Root>
```
