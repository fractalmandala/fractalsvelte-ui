# Drawer demos

Every entry is one `PreviewStage` on `/components/drawer`, tagged `demo="<id>"`.

- `sides` — the same sheet anchored to start, end, top, and bottom edges.

```svelte
<script>
	import { Drawer, DRAWER_SIDES } from '@fractaldesign/fractalsvelte-ui/drawer';
</script>

{#each DRAWER_SIDES as side (side)}
	<Drawer.Root>
		<Drawer.Trigger>side: {side}</Drawer.Trigger>
		<Drawer.Portal>
			<Drawer.Overlay />
			<Drawer.Content {side}>Sheet content</Drawer.Content>
		</Drawer.Portal>
	</Drawer.Root>
{/each}
```

- `sizes` — width rungs for side drawers and height rungs for top and bottom sheets.

```svelte
<script>
	import { Drawer } from '@fractaldesign/fractalsvelte-ui/drawer';

	let open = $state(false);
</script>

<button onclick={() => (open = true)}>Open sized sheet</button>
<Drawer.Root bind:open>
	<Drawer.Portal>
		<Drawer.Overlay />
		<Drawer.Content side="end" width="width-lg" height="h-xl">Sized sheet</Drawer.Content>
	</Drawer.Portal>
</Drawer.Root>
```

- `scrolling` — pinned header and footer around a scrollable body.

```svelte
<script>
	import { Drawer } from '@fractaldesign/fractalsvelte-ui/drawer';
</script>

<Drawer.Root>
	<Drawer.Trigger>Open Filters</Drawer.Trigger>
	<Drawer.Portal>
		<Drawer.Overlay />
		<Drawer.Content side="start" width="width-sm">
			<Drawer.Header><Drawer.Title>Filters</Drawer.Title></Drawer.Header>
			<Drawer.Body>Scrollable filter list</Drawer.Body>
			<Drawer.Footer><Drawer.Close variant="primary">Apply</Drawer.Close></Drawer.Footer>
		</Drawer.Content>
	</Drawer.Portal>
</Drawer.Root>
```

- `persistent` — dismissal guard blocking Escape and backdrop clicks via `dismissible={false}` and `onDismissAttempt`.

```svelte
<script>
	import { Drawer } from '@fractaldesign/fractalsvelte-ui/drawer';
</script>

<Drawer.Root>
	<Drawer.Trigger>Open Unsaved Draft</Drawer.Trigger>
	<Drawer.Portal>
		<Drawer.Overlay />
		<Drawer.Content side="bottom" height="h-xl" dismissible={false} onDismissAttempt={(reason) => console.log(reason)}>
			Draft sheet that blocks dismissal
		</Drawer.Content>
	</Drawer.Portal>
</Drawer.Root>
```

- `controller` — imperative `createDrawerController()` opening a detail sheet with a payload.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Drawer, createDrawerController } from '@fractaldesign/fractalsvelte-ui/drawer';

	const detail = createDrawerController();
</script>

<Button.Root onclick={() => detail.open({ payload: { name: 'Amrit' } })}>Open detail</Button.Root>
<Drawer.Root controller={detail}>
	<Drawer.Portal>
		<Drawer.Overlay />
		<Drawer.Content side="end" width="width-sm">
			{detail.payload?.name ?? 'Unknown'} opened from code
		</Drawer.Content>
	</Drawer.Portal>
</Drawer.Root>
```
