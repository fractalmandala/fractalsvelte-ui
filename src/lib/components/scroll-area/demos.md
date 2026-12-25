# Scroll Area demos

Every entry is one `PreviewStage` on `/components/scroll-area`, tagged `demo="<id>"`.

- `vertical` — vertically scrolling list with a custom vertical scrollbar track and thumb.

```svelte
<script>
	import { ScrollArea } from '@fractaldesign/fractalsvelte-ui/scroll-area';
	const tags = ['v0.1.0 — Release tag', 'v0.1.1 — Release tag', 'v0.1.2 — Release tag'];
</script>

<ScrollArea.Root type="always" class="full">
	<ScrollArea.Viewport>
		{#each tags as tag}
			<div>{tag}</div>
		{/each}
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="vertical" />
</ScrollArea.Root>
```

- `horizontal` — horizontally scrolling card rail with a horizontal bottom scrollbar.

```svelte
<script>
	import { ScrollArea } from '@fractaldesign/fractalsvelte-ui/scroll-area';
	const cards = ['Module 1', 'Module 2', 'Module 3'];
</script>

<ScrollArea.Root type="always" class="full">
	<ScrollArea.Viewport>
		<div class="row ycenter gap-sm">
			{#each cards as card}
				<div class="pad-sm shrink-0">{card}</div>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="horizontal" />
</ScrollArea.Root>
```

- `both-axes` — two-dimensional grid scrolling with vertical, horizontal, and corner tracks.

```svelte
<script>
	import { ScrollArea } from '@fractaldesign/fractalsvelte-ui/scroll-area';
</script>

<ScrollArea.Root type="always" class="full">
	<ScrollArea.Viewport>
		<div class="row gap-sm">
			<div>R1:C1</div>
			<div>R1:C2</div>
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="vertical" />
	<ScrollArea.Scrollbar orientation="horizontal" />
	<ScrollArea.Corner />
</ScrollArea.Root>
```

- `visibility-types` — `hover`, `scroll`, `auto`, and `always` scrollbar visibility modes side by side.

```svelte
<script>
	import { ScrollArea } from '@fractaldesign/fractalsvelte-ui/scroll-area';
	const types = ['hover', 'scroll', 'auto', 'always'];
</script>

{#each types as type}
	<ScrollArea.Root {type} class="full">
		<ScrollArea.Viewport>
			<div>v0.1.0 — Release tag</div>
			<div>v0.1.1 — Release tag</div>
		</ScrollArea.Viewport>
		<ScrollArea.Scrollbar orientation="vertical" />
	</ScrollArea.Root>
{/each}
```
