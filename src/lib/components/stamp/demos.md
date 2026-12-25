# Stamp demos

Each entry is one `PreviewStage` on `/components/stamp`, tagged `demo="<id>"`.

- `inline-status` — icon and dot stamps flowing inline with text, across the tone steps.

```svelte
<script>
	import { luCheck } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
	import { Stamp } from '@fractaldesign/fractalsvelte-ui/stamp';
</script>

<Stamp.Root tone="success" size="h-lg">
	{#snippet icon()}
		<Icon.Root icon={luCheck} size="h-sm" />
	{/snippet}
</Stamp.Root>
<Stamp.Root tone="warning" variant="soft" size="h-bs" shape="round" dot>warning</Stamp.Root>
<Stamp.Root tone="danger" size="h-sm" dot>due soon</Stamp.Root>
```

- `pills` — date and age stamps built from `text`, with the pill and tile shapes side by side.

```svelte
<script>
	import { Stamp } from '@fractaldesign/fractalsvelte-ui/stamp';
</script>

<Stamp.Root tone="info" size="h-bs" text="3 days ago" />
<Stamp.Root tone="neutral" size="h-bs" shape="modern" text="v2.4.1" />
<Stamp.Root tone="success" size="h-bs" shape="round" textSize="text-xs" text="shipped" />
<Stamp.Root tone="danger" size="h-bs" shape="rect" text="expired" />
<Stamp.Root tone="neutral" size="h-2xl" shape="round" square={false} text="12" />
```

- `variants` — `solid`, `soft` and `plain` treatments of the same tone ladder.

```svelte
<script>
	import { Stamp } from '@fractaldesign/fractalsvelte-ui/stamp';
</script>

<Stamp.Root tone="info" variant="solid" size="h-bs" text="info" />
<Stamp.Root tone="success" variant="soft" size="h-bs" text="success" />
<Stamp.Root tone="danger" variant="plain" size="h-bs" text="danger" />
```

- `pinned` — corner stamps over `Stamp.Frame` hosts at fixed aspect ratios.

```svelte
<script>
	import { Stamp } from '@fractaldesign/fractalsvelte-ui/stamp';
</script>

<Stamp.Frame ratio="4-3" surface="panel" class="measure-sm">
	<span class="text-sm text-secondary">Host box</span>
	<Stamp.Root tone="danger" size="h-sm" shape="mincurved" position="top-start" text="new" />
	<Stamp.Root tone="success" size="h-sm" position="bottom-end" dot>live</Stamp.Root>
</Stamp.Frame>
```
