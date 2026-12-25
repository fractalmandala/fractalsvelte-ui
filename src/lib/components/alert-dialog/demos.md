# Alert Dialog demos

Every entry is one `PreviewStage` on `/components/alert-dialog`, tagged `demo="<id>"`.

- `destructive` — destructive confirmation workflow locking outside backdrop clicks and resolving explicit Cancel vs Action clicks.

```svelte
<script>
	import { AlertDialog } from '@fractaldesign/fractalsvelte-ui/alert-dialog';

	let open = $state(false);
	let outcome = $state('Ready');
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger variant="danger">Delete Snapshot</AlertDialog.Trigger>
	<AlertDialog.Portal>
		<AlertDialog.Overlay />
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>Delete production snapshot?</AlertDialog.Title>
				<AlertDialog.Description>This permanently removes snapshot #042.</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel onclick={() => (outcome = 'Cancelled — snapshot kept')}>Keep Snapshot</AlertDialog.Cancel>
				<AlertDialog.Action variant="danger" onclick={() => (outcome = 'Deleted snapshot #042')}>
					Delete Permanently
				</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>

<p>Status: {outcome}</p>
```

- `surfaces` — elevated, overlayed, paneled, and glass alert-dialog surfaces.

```svelte
<script>
	import { AlertDialog } from '@fractaldesign/fractalsvelte-ui/alert-dialog';
</script>

{#each ['elevated', 'overlayed', 'paneled', 'glass'] as surface (surface)}
	<AlertDialog.Root>
		<AlertDialog.Trigger variant="outline">{surface}</AlertDialog.Trigger>
		<AlertDialog.Portal>
			<AlertDialog.Overlay />
			<AlertDialog.Content {surface}>
				<AlertDialog.Header>
					<AlertDialog.Title>Surface: {surface}</AlertDialog.Title>
				</AlertDialog.Header>
				<AlertDialog.Footer>
					<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
					<AlertDialog.Action>Continue</AlertDialog.Action>
				</AlertDialog.Footer>
			</AlertDialog.Content>
		</AlertDialog.Portal>
	</AlertDialog.Root>
{/each}
```

- `shapes-and-widths` — every container corner shape (`rect` to `curved`) and width rung (`width-xs` to `width-lg`).

```svelte
<script>
	import { AlertDialog } from '@fractaldesign/fractalsvelte-ui/alert-dialog';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let open = $state(false);
	let shape = $state('modern');
	let width = $state('width-sm');
</script>

{#each ['rect', 'mincurved', 'modern', 'curved'] as nextShape (nextShape)}
	<Button.Root
		variant="outline"
		onclick={() => {
			shape = nextShape;
			width = nextShape === 'curved' ? 'width-lg' : 'width-xs';
			open = true;
		}}
	>
		{nextShape}
	</Button.Root>
{/each}

<AlertDialog.Root bind:open>
	<AlertDialog.Portal>
		<AlertDialog.Overlay />
		<AlertDialog.Content {shape} {width}>
			<AlertDialog.Header>
				<AlertDialog.Title>{shape} · {width}</AlertDialog.Title>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
				<AlertDialog.Action>Confirm</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
```

- `controller` — imperative `createAlertDialogController()` awaiting a confirmed or cancelled return value.

```svelte
<script>
	import { AlertDialog, createAlertDialogController } from '@fractaldesign/fractalsvelte-ui/alert-dialog';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	const controller = createAlertDialogController();
</script>

<Button.Root
	variant="primary"
	onclick={async () => {
		const res = await controller.open({ payload: { target: 'Revoke API Token' } });
		console.log(res.returnValue);
	}}
>
	Run Controlled Prompt
</Button.Root>

<AlertDialog.Root {controller}>
	<AlertDialog.Portal>
		<AlertDialog.Overlay />
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>{controller.payload?.target ?? 'Confirm operation'}?</AlertDialog.Title>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<Button.Root variant="outline" onclick={() => controller.close('cancelled', 'action')}>Cancel</Button.Root>
				<Button.Root variant="danger" onclick={() => controller.close('confirmed', 'action')}>Confirm</Button.Root>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
```
