# Header demos

Each entry is one `PreviewStage` on `/components/header`, tagged `demo="<id>"`.

- `anatomy` — leading brand, centre title and trailing actions in one strip.

```svelte
<script>
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Header.Root sticky={false}>
	<Header.Leading>Atlas</Header.Leading>
	<Header.Title level={2} text="Documents" />
	<Header.Trailing>
		<Button.Root size="h-sm" variant="secondary">Account</Button.Root>
	</Header.Trailing>
</Header.Root>
```

- `surfaces` — the four surface recipes with and without the hairline.

```svelte
<script>
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	const surfaces = ['surface', 'panel', 'main', 'vacant'];
</script>

{#each surfaces as surface}
	<Header.Root {surface} bordered size="h-md">{surface}</Header.Root>
	<Header.Root {surface} bordered={false} size="h-md">{surface} no border</Header.Root>
{/each}
```

- `sizes` — height and font-size steps against a fixed label column.

```svelte
<script>
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	const sizes = ['h-sm', 'h-md', 'h-bs', 'h-lg'];
</script>

{#each sizes as size}
	<Header.Root {size} bordered={false} textSize="text-sm">
		<Header.Leading gap="gap-xs">{size}</Header.Leading>
		<Header.Title level={3} text="Rollup" align="center" weight="bold" />
	</Header.Root>
{/each}
```

- `rich-title` — `Header.Title` with a leading icon, a second meta line and a trailing action group.

```svelte
<script>
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Header.Root sticky={false} pad="pad-none">
	<Header.Title level={2} truncate={false} textSize="text-md">
		{#snippet children()}
			Quarterly rollup — updated a minute ago
		{/snippet}
	</Header.Title>
	<Header.Trailing>
		<Button.Root size="h-sm" variant="outline">Share</Button.Root>
	</Header.Trailing>
</Header.Root>
```
