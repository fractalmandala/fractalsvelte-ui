# Dropdown Menu demos

Every entry is one `PreviewStage` on `/components/dropdown-menu`, tagged `demo="<id>"`.

- `actions-and-groups` — action items with leading icons, grouped headings, separators, and destructive tone item.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luPlus, luTrash2 } from '@fractaldesign/icons/lucide';
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';

	let lastAction = $state('None selected');
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger variant="primary">Workspace Actions</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content>
			<DropdownMenu.Arrow />
			<DropdownMenu.Group>
				<DropdownMenu.GroupHeading>Project</DropdownMenu.GroupHeading>
				<DropdownMenu.Item onSelect={() => (lastAction = 'New Component')}>
					<Icon icon={luPlus} size={15} />
					<span>New Component</span>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Item tone="danger" onSelect={() => (lastAction = 'Delete Draft')}>
				<Icon icon={luTrash2} size={15} />
				<span>Delete Draft</span>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
```

- `checkbox-and-radio` — stateful checkbox items and mutually exclusive radio group inside a menu.

```svelte
<script>
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';

	let showGrid = $state(true);
	let density = $state('comfortable');
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger variant="outline">View Settings</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content width="width-sm">
			<DropdownMenu.Group>
				<DropdownMenu.GroupHeading inset>Overlays</DropdownMenu.GroupHeading>
				<DropdownMenu.CheckboxItem bind:checked={showGrid} closeOnSelect={false}>Show Layout Grid</DropdownMenu.CheckboxItem>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.RadioGroup bind:value={density}>
				<DropdownMenu.GroupHeading inset>Density</DropdownMenu.GroupHeading>
				<DropdownMenu.RadioItem value="compact">Compact</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="comfortable">Comfortable</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="spacious">Spacious</DropdownMenu.RadioItem>
			</DropdownMenu.RadioGroup>
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
```

- `submenus` — multi-level nested `Sub` / `SubTrigger` / `SubContent` navigation.

```svelte
<script>
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger variant="outline">Export Bundle</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content width="width-sm">
			<DropdownMenu.Item>Copy Registry JSON</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>Export As</DropdownMenu.SubTrigger>
				<DropdownMenu.Portal>
					<DropdownMenu.SubContent>
						<DropdownMenu.Item>SVG Vector</DropdownMenu.Item>
						<DropdownMenu.Item>PNG Image</DropdownMenu.Item>
						<DropdownMenu.Item>Markdown Docs</DropdownMenu.Item>
					</DropdownMenu.SubContent>
				</DropdownMenu.Portal>
			</DropdownMenu.Sub>
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';
</script>

{#each ['elevated', 'overlayed', 'paneled', 'glass'] as surface (surface)}
	<DropdownMenu.Root>
		<DropdownMenu.Trigger variant="outline">{surface}</DropdownMenu.Trigger>
		<DropdownMenu.Portal>
			<DropdownMenu.Content {surface} width="width-sm">
				<DropdownMenu.Arrow />
				<DropdownMenu.Item>Inspect Layers</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Portal>
	</DropdownMenu.Root>
{/each}
```
