# Command demos

Every entry is one `PreviewStage` on `/components/command`, tagged `demo="<id>"`.

- `palette` — searchable inline command menu with categorized groups and selection readout.

```svelte
<script>
	import { Command } from '@fractaldesign/fractalsvelte-ui/command';
</script>

<Command.Root label="Workspace Commands">
	<Command.Input placeholder="Type a command or search..." />
	<Command.List>
		<Command.Viewport>
			<Command.Empty>No matching commands found.</Command.Empty>
			<Command.Group value="suggestions">
				<Command.GroupHeading>Suggestions</Command.GroupHeading>
				<Command.GroupItems>
					<Command.Item value="New Component" keywords={['create']} onSelect={() => console.log('New Component')}>New Component</Command.Item>
					<Command.Item value="Settings" keywords={['config']} onSelect={() => console.log('Settings')}>Settings</Command.Item>
				</Command.GroupItems>
			</Command.Group>
		</Command.Viewport>
	</Command.List>
</Command.Root>
```

- `dialog-palette` — command palette embedded inside a modal `Dialog.Root`.

```svelte
<script>
	import { Command } from '@fractaldesign/fractalsvelte-ui/command';
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';

	let open = $state(false);
</script>

<Dialog.Root bind:open={open}>
	<Dialog.Trigger variant="primary">Open Command Dialog</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content pad="pad-xs" width="width-md">
			<Command.Root surface="vacant" width="width-full" label="Quick Launcher">
				<Command.Input autofocus placeholder="Search actions or docs..." />
				<Command.List>
					<Command.Viewport>
						<Command.Group value="quick">
							<Command.GroupHeading>Quick Actions</Command.GroupHeading>
							<Command.GroupItems>
								<Command.Item onSelect={() => (open = false)}>Run Gate Check</Command.Item>
							</Command.GroupItems>
						</Command.Group>
					</Command.Viewport>
				</Command.List>
			</Command.Root>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

- `groups-and-empty` — live fuzzy filtering hiding empty groups cleanly while showing `Command.Empty`.

```svelte
<script>
	import { Command } from '@fractaldesign/fractalsvelte-ui/command';
</script>

<Command.Root width="width-md" label="Filterable Registry">
	<Command.Input placeholder="Try 'alpha' or 'xyz-none'..." />
	<Command.List>
		<Command.Viewport>
			<Command.Empty>Zero matching registry entries.</Command.Empty>
			<Command.Group value="core">
				<Command.GroupHeading>Core Modules</Command.GroupHeading>
				<Command.GroupItems>
					<Command.Item value="Alpha Core" onSelect={() => console.log('Alpha Core')}>Alpha Core</Command.Item>
				</Command.GroupItems>
			</Command.Group>
		</Command.Viewport>
	</Command.List>
</Command.Root>
```

- `surfaces` — elevated, outlined, vacant, paneled, and glass command container surfaces.

```svelte
<script>
	import { Command } from '@fractaldesign/fractalsvelte-ui/command';
	import { INLINE_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each INLINE_SURFACES as surface (surface)}
	<Command.Root {surface} width="width-xs" label="Surface {surface}">
		<Command.Input placeholder="{surface}..." />
		<Command.List>
			<Command.Viewport>
				<Command.Item>Primary Action</Command.Item>
			</Command.Viewport>
		</Command.List>
	</Command.Root>
{/each}
```
