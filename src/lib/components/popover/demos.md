# Popover demos

Every entry is one `PreviewStage` on `/components/popover`, tagged `demo="<id>"`.

- `interactive` — floating settings panel with interactive switches, arrow, and close button.

```svelte
<script>
	import { Popover } from '@fractaldesign/fractalsvelte-ui/popover';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	let liveReload = $state(true);
</script>

<Popover.Root>
	<Popover.Trigger variant="primary">Display Options</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content width="width-sm">
			<Popover.Arrow />
			<Switch.Root bind:checked={liveReload} aria-label="Toggle live reload" />
			<Popover.Close size="h-sm" variant="outline">Done</Popover.Close>
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
```

- `sides-and-align` — popovers anchored across all four `side` values and `start` / `center` / `end` alignments.

```svelte
<script>
	import { SIDES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import { Popover } from '@fractaldesign/fractalsvelte-ui/popover';
</script>

{#each SIDES as side (side)}
	<Popover.Root>
		<Popover.Trigger variant="outline">side: {side}</Popover.Trigger>
		<Popover.Portal>
			<Popover.Content {side} align="center" width="width-xs" />
		</Popover.Portal>
	</Popover.Root>
{/each}
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { OVERLAY_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import { Popover } from '@fractaldesign/fractalsvelte-ui/popover';
</script>

{#each OVERLAY_SURFACES as surface (surface)}
	<Popover.Root>
		<Popover.Trigger variant="outline">{surface}</Popover.Trigger>
		<Popover.Portal>
			<Popover.Content {surface} width="width-sm" />
		</Popover.Portal>
	</Popover.Root>
{/each}
```

- `hover-and-controlled` — hover-triggered `openOnHover` popover alongside a controlled `bind:open` popover.

```svelte
<script>
	import { Popover } from '@fractaldesign/fractalsvelte-ui/popover';
	let open = $state(false);
</script>

<Popover.Root>
	<Popover.Trigger openOnHover openDelay={80} closeDelay={150}>Hover or Click Me</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content width="width-xs" />
	</Popover.Portal>
</Popover.Root>

<Popover.Root bind:open={open}>
	<Popover.Trigger variant="secondary">Controlled Anchor</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content side="right" width="width-xs" />
	</Popover.Portal>
</Popover.Root>
```
