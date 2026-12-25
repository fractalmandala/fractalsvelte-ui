# Hover Card demos

Every entry is one `PreviewStage` on `/components/hover-card`, tagged `demo="<id>"`.

- `inline-cards` — pointer-hover profile and package preview cards opened from inline triggers in prose.

```svelte
<script>
	import { HoverCard } from '@fractaldesign/fractalsvelte-ui/hover-card';
</script>

<p>
	Built on
	<HoverCard.Root openDelay={120} closeDelay={80}>
		<HoverCard.Trigger textColor="text-primary">Fractalstyler</HoverCard.Trigger>
		<HoverCard.Portal>
			<HoverCard.Content>
				<HoverCard.Arrow />
				<span>Fractalstyler</span>
				<span>Closed-world utility vocabulary: 673 classes, 0 runtime.</span>
			</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
	for styling.
</p>
```

- `sides` — hover cards placed across `top`, `right`, `bottom`, and `left` sides of the trigger.

```svelte
<script>
	import { HoverCard } from '@fractaldesign/fractalsvelte-ui/hover-card';
	const sides = ['top', 'right', 'bottom', 'left'];
</script>

{#each sides as side (side)}
	<HoverCard.Root>
		<HoverCard.Trigger textColor="text-primary">card: {side}</HoverCard.Trigger>
		<HoverCard.Portal>
			<HoverCard.Content {side} width="width-xs">
				<HoverCard.Arrow />
				<span>Anchored on the {side} edge of the trigger.</span>
			</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
{/each}
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { HoverCard } from '@fractaldesign/fractalsvelte-ui/hover-card';
	const surfaces = ['elevated', 'overlayed', 'paneled', 'glass'];
	const widths = ['width-xs', 'width-sm', 'width-md'];
</script>

{#each surfaces as surface (surface)}
	<HoverCard.Root>
		<HoverCard.Trigger>{surface}</HoverCard.Trigger>
		<HoverCard.Portal>
			<HoverCard.Content {surface} width="width-sm">Card with the {surface} surface.</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
{/each}
{#each widths as width (width)}
	<HoverCard.Root>
		<HoverCard.Trigger>{width}</HoverCard.Trigger>
		<HoverCard.Portal>
			<HoverCard.Content {width}>Card constrained to the {width} rung.</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
{/each}
```

- `pinned-and-controlled` — controlled `bind:open` card pinned by a button, dismissed by `HoverCard.Close`.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { HoverCard } from '@fractaldesign/fractalsvelte-ui/hover-card';
	let pinnedOpen = $state(false);
</script>

<Button.Root variant={pinnedOpen ? 'primary' : 'outline'} onclick={() => (pinnedOpen = !pinnedOpen)}>
	{pinnedOpen ? 'Release Card' : 'Pin Card'}
</Button.Root>
<HoverCard.Root bind:open={pinnedOpen} openDelay={120} closeDelay={400}>
	<HoverCard.Trigger>v0.1.0 release notes</HoverCard.Trigger>
	<HoverCard.Portal>
		<HoverCard.Content side="right" width="width-sm">
			<span>Controlled open state is currently {String(pinnedOpen)}.</span>
			<HoverCard.Close>Close</HoverCard.Close>
		</HoverCard.Content>
	</HoverCard.Portal>
</HoverCard.Root>
```
