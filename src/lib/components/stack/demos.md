# Stack demos

Each entry is one `PreviewStage` on `/components/stack`, tagged `demo="<id>"`.

- `directions` — horizontal and vertical stacks of the same three blocks.

```svelte
<script>
	import { Stack } from '@fractaldesign/fractalsvelte-ui/stack';
</script>

<Stack.Root orientation="horizontal" gap="gap-sm">
	<div class="elevated modern pad-md text-sm">One</div>
	<div class="elevated modern pad-md text-sm">Two</div>
	<div class="elevated modern pad-md text-sm">Three</div>
</Stack.Root>

<Stack.Root gap="gap-sm">
	<div class="elevated modern pad-md text-sm">One</div>
	<div class="elevated modern pad-md text-sm">Two</div>
	<div class="elevated modern pad-md text-sm">Three</div>
</Stack.Root>
```

- `alignment` — cross-axis `align` and main-axis `justify` combinations.

```svelte
<script>
	import { Stack } from '@fractaldesign/fractalsvelte-ui/stack';
</script>

<Stack.Root orientation="horizontal" align="center" gap="gap-sm">
	<div class="elevated modern pad-md text-sm">A</div>
	<div class="elevated modern pad-md text-sm wfull">A much wider block</div>
	<div class="elevated modern pad-md text-sm">A</div>
</Stack.Root>

<Stack.Root orientation="horizontal" justify="between" gap="gap-sm" pad="pad-sm">
	<div class="elevated modern pad-md text-sm">start</div>
	<div class="elevated modern pad-md text-sm">end</div>
</Stack.Root>
```

- `wrapping` — a wrapping horizontal stack that folds onto extra lines.

```svelte
<script>
	import { Stack } from '@fractaldesign/fractalsvelte-ui/stack';
</script>

<Stack.Root orientation="horizontal" wrap gap="gap-sm">
	<div class="elevated modern pad-md text-sm">Alpha</div>
	<div class="elevated modern pad-md text-sm">Beta</div>
	<div class="elevated modern pad-md text-sm">Gamma</div>
	<div class="elevated modern pad-md text-sm">Delta</div>
	<div class="elevated modern pad-md text-sm">Epsilon</div>
	<div class="elevated modern pad-md text-sm">Zeta</div>
</Stack.Root>
```
