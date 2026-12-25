# Context Menu demos

Every entry is one `PreviewStage` on `/components/context-menu`, tagged `demo="<id>"`.

- `canvas-actions` — right-click canvas zone opening contextual clipboard and file actions.

```svelte
<script>
	import { ContextMenu } from '@fractaldesign/fractalsvelte-ui/context-menu';
	let lastCommand = $state('None');
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger>Right-click Canvas Target</ContextMenu.Trigger>
	<ContextMenu.Portal>
		<ContextMenu.Content>
			<ContextMenu.Item onSelect={() => (lastCommand = 'Cut Layer')}>Cut Layer</ContextMenu.Item>
			<ContextMenu.Separator />
			<ContextMenu.Item tone="danger" onSelect={() => (lastCommand = 'Delete Selection')}>Delete Selection</ContextMenu.Item>
		</ContextMenu.Content>
	</ContextMenu.Portal>
</ContextMenu.Root>
```

- `checkbox-and-radio` — stateful checkbox toggles and radio selection inside a right-click menu.

```svelte
<script>
	import { ContextMenu } from '@fractaldesign/fractalsvelte-ui/context-menu';
	let snap = $state(true);
	let zoom = $state('100%');
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger>Right-click for Viewport Options</ContextMenu.Trigger>
	<ContextMenu.Portal>
		<ContextMenu.Content width="width-sm">
			<ContextMenu.CheckboxItem bind:checked={snap} closeOnSelect={false}>Snap to Grid</ContextMenu.CheckboxItem>
			<ContextMenu.RadioGroup bind:value={zoom}>
				<ContextMenu.RadioItem value="50%">50%</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="100%">100%</ContextMenu.RadioItem>
			</ContextMenu.RadioGroup>
		</ContextMenu.Content>
	</ContextMenu.Portal>
</ContextMenu.Root>
```

- `submenus` — cascading submenu opened from a right-click canvas target.

```svelte
<script>
	import { ContextMenu } from '@fractaldesign/fractalsvelte-ui/context-menu';
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger>Right-click for Layer Ordering</ContextMenu.Trigger>
	<ContextMenu.Portal>
		<ContextMenu.Content>
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger>Arrange Order</ContextMenu.SubTrigger>
				<ContextMenu.Portal>
					<ContextMenu.SubContent>
						<ContextMenu.Item>Bring to Front</ContextMenu.Item>
						<ContextMenu.Item>Send to Back</ContextMenu.Item>
					</ContextMenu.SubContent>
				</ContextMenu.Portal>
			</ContextMenu.Sub>
		</ContextMenu.Content>
	</ContextMenu.Portal>
</ContextMenu.Root>
```

- `surfaces` — elevated, overlayed, paneled, and glass context menu surfaces.

```svelte
<script>
	import { ContextMenu } from '@fractaldesign/fractalsvelte-ui/context-menu';
	const surfaces = ['elevated', 'overlayed', 'paneled', 'glass'];
</script>

{#each surfaces as surface (surface)}
	<ContextMenu.Root>
		<ContextMenu.Trigger>Right-click for {surface}</ContextMenu.Trigger>
		<ContextMenu.Portal>
			<ContextMenu.Content {surface}>
				<ContextMenu.Item>Inspect Element</ContextMenu.Item>
			</ContextMenu.Content>
		</ContextMenu.Portal>
	</ContextMenu.Root>
{/each}
```
