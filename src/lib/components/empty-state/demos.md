# Empty-state demos

Every entry is one `PreviewStage` on `/components/empty-state`, tagged `demo="<id>"`.

- `classic` — the default centred vertical state: framed media, title, description and one action.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { EmptyState } from '@fractaldesign/fractalsvelte-ui/empty-state';
</script>

<EmptyState.Root label="No archives" surface="outlined">
	<EmptyState.Media />
	<EmptyState.Title text="No archives yet" />
	<EmptyState.Description text="Import a folder or create the first archive." />
	<EmptyState.Action>
		<Button.Root size="h-md">Create archive</Button.Root>
	</EmptyState.Action>
</EmptyState.Root>
```

- `sizes` — `size="sm"`, `md` and `lg` side by side, showing the pad, gap, media and type ladders.

```svelte
<script>
	import { EmptyState } from '@fractaldesign/fractalsvelte-ui/empty-state';
</script>

{#each ['sm', 'md', 'lg'] as size (size)}
	<EmptyState.Root {size} surface="outlined">
		<EmptyState.Media />
		<EmptyState.Title text="Nothing here" />
	</EmptyState.Root>
{/each}
```

- `inline` — `orientation="horizontal"` banner variant with the action pushed to the trailing edge.

```svelte
<script>
	import { luCloudOff } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { EmptyState } from '@fractaldesign/fractalsvelte-ui/empty-state';
</script>

<EmptyState.Root orientation="horizontal" surface="outlined" label="Offline">
	<EmptyState.Media icon={luCloudOff} frame={false} iconSize={20} />
	<EmptyState.Title text="Offline" level={4} size="text-bs" />
	<EmptyState.Description text="Cached notes are still editable." />
	<EmptyState.Action gap="gap-xs">
		<Button.Root variant="secondary" size="h-sm">Retry</Button.Root>
	</EmptyState.Action>
</EmptyState.Root>
```

- `search` — custom `Media` children, an unframed glyph and `live` announcements for a filtered list.

```svelte
<script>
	import { luSearch } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/icons';
	import { EmptyState } from '@fractaldesign/fractalsvelte-ui/empty-state';
</script>

<EmptyState.Root live size="sm" surface="outlined">
	<EmptyState.Media>
		<Icon icon={luSearch} size={22} />
	</EmptyState.Media>
	<EmptyState.Title text="No match for that filter" />
	<EmptyState.Description text="Try a shorter fragment." />
</EmptyState.Root>
```
