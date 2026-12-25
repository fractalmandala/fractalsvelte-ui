# Menu demos

Every entry is one `PreviewStage` on `/components/menu`, tagged `demo="<id>"`.

- `action-list` — grouped action items with leading icons, separators, shortcut hints, and a destructive tone item.

```svelte
<script>
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';
</script>

<Menu.Root>
	<Menu.Trigger variant="primary">Canvas Actions</Menu.Trigger>
	<Menu.Portal>
		<Menu.Content width="width-sm">
			<Menu.Arrow />
			<Menu.Group>
				<Menu.GroupHeading>Document</Menu.GroupHeading>
				<Menu.Item onSelect={() => {}}><span>New Frame</span><Menu.Shortcut>N</Menu.Shortcut></Menu.Item>
				<Menu.Item disabled><span>Invite Collaborator</span></Menu.Item>
			</Menu.Group>
			<Menu.Separator />
			<Menu.Item tone="danger">Delete Draft</Menu.Item>
		</Menu.Content>
	</Menu.Portal>
</Menu.Root>
```

- `checkbox-and-radio` — stateful checkbox items and a mutually exclusive radio group inside one menu.

```svelte
<script>
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';

	let showGrid = $state(true);
	let density = $state('comfortable');
</script>

<Menu.Root>
	<Menu.Trigger variant="outline">View Settings</Menu.Trigger>
	<Menu.Portal>
		<Menu.Content width="width-sm">
			<Menu.CheckboxItem bind:checked={showGrid} closeOnSelect={false}>Show Layout Grid</Menu.CheckboxItem>
			<Menu.Separator />
			<Menu.RadioGroup bind:value={density}>
				<Menu.RadioItem value="compact">Compact</Menu.RadioItem>
				<Menu.RadioItem value="comfortable">Comfortable</Menu.RadioItem>
			</Menu.RadioGroup>
		</Menu.Content>
	</Menu.Portal>
</Menu.Root>
```

- `submenus` — nested `Sub` / `SubTrigger` / `SubContent` cascade opened by hover or ArrowRight.

```svelte
<script>
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';
</script>

<Menu.Root>
	<Menu.Trigger>Export Bundle</Menu.Trigger>
	<Menu.Portal>
		<Menu.Content width="width-sm">
			<Menu.Sub>
				<Menu.SubTrigger>Export As</Menu.SubTrigger>
				<Menu.Portal>
					<Menu.SubContent>
						<Menu.Item>SVG Vector</Menu.Item>
						<Menu.Item>PNG Image</Menu.Item>
					</Menu.SubContent>
				</Menu.Portal>
			</Menu.Sub>
		</Menu.Content>
	</Menu.Portal>
</Menu.Root>
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';
</script>

<Menu.Root>
	<Menu.Trigger variant="outline">glass</Menu.Trigger>
	<Menu.Portal>
		<Menu.Content surface="glass" width="width-md">
			<Menu.Arrow />
			<Menu.Group>
				<Menu.GroupHeading>Surface: glass</Menu.GroupHeading>
				<Menu.Item>Inspect Layers</Menu.Item>
			</Menu.Group>
		</Menu.Content>
	</Menu.Portal>
</Menu.Root>
```

- `icon-only-trigger` — compact `iconOnly` trigger plus controlled `bind:open` with an event readout.

```svelte
<script>
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let open = $state(false);
	let openCount = $state(0);
</script>

<Menu.Root bind:open onOpenChange={(next) => next && (openCount += 1)}>
	<Menu.Trigger variant="ghost" iconOnly>⋯</Menu.Trigger>
	<Menu.Portal>
		<Menu.Content width="width-sm">
			<Menu.Item>Mark All Read</Menu.Item>
		</Menu.Content>
	</Menu.Portal>
</Menu.Root>

<Button.Root variant="outline" onclick={() => (open = !open)}>Opens: {openCount}</Button.Root>
```
