# Skeleton demos

Every entry is one `PreviewStage` on `/components/skeleton`, tagged `demo="<id>"`.

- `text-lines` — paragraph and heading placeholders built from `Skeleton.Text` line rungs.

```svelte
<script>
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui/skeleton';
</script>

<Skeleton.Root label="Loading heading">
	<Skeleton.Text lines={1} size="h-lg" lastWidth="width-md" />
</Skeleton.Root>
<Skeleton.Root label="Loading paragraph">
	<Skeleton.Text lines={4} size="h-sm" lastWidth="width-sm" />
</Skeleton.Root>
<Skeleton.Root label="Loading caption">
	<Skeleton.Text lines={2} size="h-xs" lastWidth="width-xs" />
</Skeleton.Root>
```

- `shapes` — `Skeleton.Block` across every `Shape` preset and the `Size` rungs.

```svelte
<script>
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui/skeleton';
</script>

<Skeleton.Root label="Loading shapes" width="width-xs">
	<Skeleton.Block shape="rect" size="h-bs" />
	<Skeleton.Block shape="curved" size="h-bs" />
	<Skeleton.Block shape="round" size="h-bs" />
</Skeleton.Root>
<Skeleton.Root label="Loading size rungs" width="width-xs">
	<Skeleton.Block size="h-xs" shape="modern" />
	<Skeleton.Block size="h-lg" shape="modern" />
</Skeleton.Root>
```

- `fills-motion` — the four `fill` tones under each `motion` setting, including the static fallback.

```svelte
<script>
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui/skeleton';
</script>

<Skeleton.Root orientation="horizontal" gap="gap-md" motion="pulse" label="Loading fills">
	<Skeleton.Block fill="panel" size="h-bs" grow />
	<Skeleton.Block fill="input" size="h-bs" grow />
	<Skeleton.Block fill="surface" size="h-bs" grow />
	<Skeleton.Block fill="button" size="h-bs" grow />
</Skeleton.Root>
<Skeleton.Root orientation="horizontal" gap="gap-md" motion="shimmer" label="Loading shimmer">
	<Skeleton.Block size="h-bs" grow />
</Skeleton.Root>
```

- `composed` — profile card, list rows and toolbar built by composing the parts.

```svelte
<script>
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui/skeleton';
</script>

<Skeleton.Root orientation="horizontal" gap="gap-md" label="Loading profile">
	<Skeleton.Avatar size="h-xl" />
	<Skeleton.Text lines={3} size="h-xs" grow />
</Skeleton.Root>
<Skeleton.Root orientation="horizontal" gap="gap-sm" label="Loading actions">
	<Skeleton.Button width="width-xs" />
	<Skeleton.Button width="width-xs" caption={false} icon />
</Skeleton.Root>
```

- `toggle` — `loading` swapping the placeholder region for the real `content` snippet.

```svelte
<script>
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui/skeleton';

	let loading = $state(true);
</script>

<Skeleton.Root {loading} gap="gap-md" width="width-md" label="Loading summary">
	{#snippet content()}
		<p>Deployment summary is live.</p>
	{/snippet}
	<Skeleton.Block size="h-lg" width="width-sm" />
	<Skeleton.Text lines={2} />
</Skeleton.Root>
```
