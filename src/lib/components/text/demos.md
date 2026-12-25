# Text demos

Each entry is one `PreviewStage` on `/components/text`, tagged `demo="<id>"`.

- `tones` — the full semantic tone axis, including the accent ink.

```svelte
<script>
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
</script>

<Text.Root tone="secondary">secondary tone copy</Text.Root>
<Text.Root tone="themed">themed accent ink</Text.Root>
<Text.Root tone="success">success tone copy</Text.Root>
<Text.Root tone="danger">danger tone copy</Text.Root>
<Text.Root textColor="text-warning">textColor override</Text.Root>
```

- `sizes` — every font size rung on one line of copy.

```svelte
<script>
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
</script>

<Text.Root textSize="text-xs">text-xs rung</Text.Root>
<Text.Root textSize="text-sm">text-sm rung</Text.Root>
<Text.Root textSize="text-md">text-md rung</Text.Root>
<Text.Root textSize="text-lg">text-lg rung</Text.Root>
<Text.Root textSize="text-2xl">text-2xl rung</Text.Root>
<Text.Root textSize="text-3xl">text-3xl rung</Text.Root>
```

- `weights` — the weight axis from light to extra bold.

```svelte
<script>
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
</script>

<Text.Root weight="weight-300" textSize="text-lg">light weight</Text.Root>
<Text.Root weight="weight-500" textSize="text-lg">medium weight</Text.Root>
<Text.Root weight="weight-700" textSize="text-lg">bold weight</Text.Root>
<Text.Root weight="weight-800" textSize="text-lg">extra bold weight</Text.Root>
<Text.Root textSize="text-lg">Inherited weight</Text.Root>
```

- `mono` — monospace runs, next to an inline code element for contrast.

```svelte
<script>
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
</script>

<Text.Root as="p">
	Plain copy with a <Text.Root mono>monospace run</Text.Root> inside it.
</Text.Root>
<Text.Root mono textSize="text-bs">let gain = 0.62;</Text.Root>
```

- `truncate` — single-line ellipsis inside a width-capped container.

```svelte
<script>
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
</script>

<div class="width-sm">
	<Text.Root truncate weight="weight-600">The rhythm section locks in before the filter opens.</Text.Root>
</div>
<div class="width-md">
	<Text.Root truncate tone="secondary">The rhythm section locks in before the filter opens.</Text.Root>
</div>
```
