# Dialog demos

Every entry is one `PreviewStage` on `/components/dialog`, tagged `demo="<id>"`.

- `surfaces` — elevated, overlayed, paneled, and glass modal surfaces.

```svelte
<script>
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';
</script>

<Dialog.Root>
	<Dialog.Trigger variant="outline">Open</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content surface="glass">
			<Dialog.Header>
				<Dialog.Title>Surface: glass</Dialog.Title>
				<Dialog.Description>Set surface to elevated, overlayed, paneled or glass.</Dialog.Description>
			</Dialog.Header>
			<Dialog.Footer>
				<Dialog.Close variant="outline">Close</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

- `shapes-and-widths` — every container corner shape (`rect` to `curved`) and width rung (`width-xs` to `width-lg`, including `width-bs`).

```svelte
<script>
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';

	let open = $state(false);
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger variant="outline">Inspect geometry</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content shape="curved" width="width-lg">
			<Dialog.Header>
				<Dialog.Title>curved · width-lg</Dialog.Title>
				<Dialog.Description>Shapes run rect to curved; widths run width-xs to width-lg.</Dialog.Description>
			</Dialog.Header>
			<Dialog.Footer>
				<Dialog.Close variant="primary">Done</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

- `dismissal-guard` — unsaved-changes guard blocking Escape and backdrop clicks via `dismissible={false}` and `onDismissAttempt`.

```svelte
<script>
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';

	let dismissible = $state(false);
</script>

<Dialog.Root>
	<Dialog.Trigger variant="primary">Open Guarded Dialog</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content
			{dismissible}
			onDismissAttempt={(reason) => console.log(`blocked ${reason}`)}
		>
			<Dialog.Header>
				<Dialog.Title>Release Checklist</Dialog.Title>
				<Dialog.Description>Escape and outside clicks are blocked while dismissible is false.</Dialog.Description>
			</Dialog.Header>
			<Dialog.Footer>
				<Dialog.Close variant="outline">Cancel</Dialog.Close>
				<Dialog.Close variant="primary">Acknowledge</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

- `nested` — confirmation dialog opened on top of an existing parent dialog.

```svelte
<script>
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';

	let parentOpen = $state(false);
	let nestedOpen = $state(false);
</script>

<Dialog.Root bind:open={parentOpen}>
	<Dialog.Trigger variant="outline">Open Project Settings</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content width="width-md">
			<Dialog.Header>
				<Dialog.Title>Project Settings</Dialog.Title>
			</Dialog.Header>
			<Dialog.Body>
				<Dialog.Root bind:open={nestedOpen}>
					<Dialog.Trigger variant="danger" class="wmax">Rotate Signing Keys…</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay />
						<Dialog.Content width="width-sm">
							<Dialog.Header>
								<Dialog.Title>Confirm Key Rotation</Dialog.Title>
							</Dialog.Header>
							<Dialog.Footer>
								<Dialog.Close variant="outline">Keep Current</Dialog.Close>
								<Dialog.Close variant="danger">Rotate Now</Dialog.Close>
							</Dialog.Footer>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			</Dialog.Body>
			<Dialog.Footer>
				<Dialog.Close variant="primary">Done</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

- `controller` — imperative `createDialogController()` opening, passing payload, and returning a typed outcome.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Dialog, createDialogController } from '@fractaldesign/fractalsvelte-ui/dialog';

	const confirm = createDialogController();

	async function runConfirm(action) {
		const result = await confirm.open({ payload: { action } });
		console.log(result.returnValue);
	}
</script>

<Button.Root variant="primary" onclick={() => runConfirm('Publish v0.1.0')}>Open from Code</Button.Root>
<Dialog.Root controller={confirm}>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content width="width-sm">
			<Dialog.Header>
				<Dialog.Title>{confirm.payload?.action ?? 'Confirm action'}?</Dialog.Title>
			</Dialog.Header>
			<Dialog.Footer>
				<Button.Root variant="outline" onclick={() => confirm.close('cancelled', 'action')}>Cancel</Button.Root>
				<Button.Root variant="primary" onclick={() => confirm.close('confirmed', 'action')}>Confirm</Button.Root>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```
