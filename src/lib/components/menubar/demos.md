# Menubar demos

Every entry is one `PreviewStage` on `/components/menubar`, tagged `demo="<id>"`.

- `application-bar` — classic File / Edit / View desktop menu bar with keyboard arrow switching across triggers.

```svelte
<script>
	import { Menubar } from '@fractaldesign/fractalsvelte-ui/menubar';
</script>

<Menubar.Root>
	<Menubar.Menu value="file">
		<Menubar.Trigger>File</Menubar.Trigger>
		<Menubar.Portal>
			<Menubar.Content>
				<Menubar.Item>New Tab</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item>Print</Menubar.Item>
			</Menubar.Content>
		</Menubar.Portal>
	</Menubar.Menu>
	<Menubar.Menu value="edit">
		<Menubar.Trigger>Edit</Menubar.Trigger>
		<Menubar.Portal>
			<Menubar.Content>
				<Menubar.Item>Undo</Menubar.Item>
				<Menubar.Item>Redo</Menubar.Item>
			</Menubar.Content>
		</Menubar.Portal>
	</Menubar.Menu>
	<Menubar.Menu value="view">
		<Menubar.Trigger>View</Menubar.Trigger>
		<Menubar.Portal>
			<Menubar.Content>
				<Menubar.Item>Zoom In</Menubar.Item>
			</Menubar.Content>
		</Menubar.Portal>
	</Menubar.Menu>
</Menubar.Root>
```

- `checkbox-and-radio` — stateful checkbox toggles and radio selection inside a menubar panel.

```svelte
<script>
	import { Menubar } from '@fractaldesign/fractalsvelte-ui/menubar';

	let showSidebar = $state(true);
	let dock = $state('bottom');
</script>

<Menubar.Root>
	<Menubar.Menu value="appearance">
		<Menubar.Trigger>Appearance</Menubar.Trigger>
		<Menubar.Portal>
			<Menubar.Content width="width-sm">
				<Menubar.Group>
					<Menubar.GroupHeading inset>Workspace</Menubar.GroupHeading>
					<Menubar.CheckboxItem bind:checked={showSidebar} closeOnSelect={false}>
						Show Primary Sidebar
					</Menubar.CheckboxItem>
				</Menubar.Group>
				<Menubar.Separator />
				<Menubar.RadioGroup bind:value={dock}>
					<Menubar.RadioItem value="bottom">Bottom Dock</Menubar.RadioItem>
					<Menubar.RadioItem value="right">Right Dock</Menubar.RadioItem>
				</Menubar.RadioGroup>
			</Menubar.Content>
		</Menubar.Portal>
	</Menubar.Menu>
</Menubar.Root>
```

- `submenus` — nested `Sub` / `SubTrigger` / `SubContent` opened from within a menubar panel.

```svelte
<script>
	import { Menubar } from '@fractaldesign/fractalsvelte-ui/menubar';
</script>

<Menubar.Root>
	<Menubar.Menu value="share-menu">
		<Menubar.Trigger>Publish</Menubar.Trigger>
		<Menubar.Portal>
			<Menubar.Content>
				<Menubar.Item>Validate Package</Menubar.Item>
				<Menubar.Sub>
					<Menubar.SubTrigger>Share Artifact</Menubar.SubTrigger>
					<Menubar.Portal>
						<Menubar.SubContent>
							<Menubar.Item>Copy Package URL</Menubar.Item>
							<Menubar.Item>Export Tarball</Menubar.Item>
						</Menubar.SubContent>
					</Menubar.Portal>
				</Menubar.Sub>
			</Menubar.Content>
		</Menubar.Portal>
	</Menubar.Menu>
</Menubar.Root>
```

- `surfaces` — outlined, elevated, paneled, and glass menubar surfaces.

```svelte
<script>
	import { Menubar } from '@fractaldesign/fractalsvelte-ui/menubar';
</script>

{#each ['outlined', 'elevated', 'paneled', 'glass'] as surface (surface)}
	<Menubar.Root {surface}>
		<Menubar.Menu value="bar">
			<Menubar.Trigger>{surface}</Menubar.Trigger>
			<Menubar.Portal>
				<Menubar.Content>
					<Menubar.Item>Bar surface: {surface}</Menubar.Item>
				</Menubar.Content>
			</Menubar.Portal>
		</Menubar.Menu>
	</Menubar.Root>
{/each}
```
