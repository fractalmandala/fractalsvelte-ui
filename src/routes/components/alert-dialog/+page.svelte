<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luTrash2 } from '@fractaldesign/icons/lucide';
	import { AlertDialog, createAlertDialogController } from '@fractaldesign/fractalsvelte-ui/alert-dialog';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import {
		CONTAINER_SHAPES,
		OVERLAY_SURFACES,
		type ContainerShape,
		type OverlaySurface,
		type Width
	} from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/alert-dialog/api.md?raw';
	import comments from '../../../lib/components/alert-dialog/comments.md?raw';
	import demos from '../../../lib/components/alert-dialog/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = [
		'width-xs',
		'width-sm',
		'width-md',
		'width-bs',
		'width-lg'
	];

	interface ArchivePayload {
		target: string;
	}

	let destructiveOpen = $state(false);
	let destructiveOutcome = $state('Ready (no changes applied)');
	let deletedCount = $state(0);

	let openSurface = $state<OverlaySurface | null>(null);
	let geometryOpen = $state(false);
	let activeShape = $state<ContainerShape>('modern');
	let activeWidth = $state<Width>('width-sm');

	const controller = createAlertDialogController<ArchivePayload, 'confirmed' | 'cancelled'>();
	let controllerOutcome = $state('Waiting for command');

	function openGeometry(nextShape: ContainerShape, nextWidth: Width) {
		activeShape = nextShape;
		activeWidth = nextWidth;
		geometryOpen = true;
	}

	function handleDestructiveConfirm() {
		deletedCount += 1;
		destructiveOutcome = `Deleted snapshot #${deletedCount}`;
		destructiveOpen = false;
	}

	function handleDestructiveCancel() {
		destructiveOutcome = 'Cancelled deletion — snapshot kept';
	}

	async function runControlledAlert(target: string) {
		const res = await controller.open({ payload: { target } });
		if (res.returnValue === 'confirmed') {
			controllerOutcome = `Confirmed: ${target}`;
		} else {
			controllerOutcome = `Cancelled: ${target} (${res.reason})`;
		}
	}
</script>

<header class="page-header">
	<h1 class="page-title">Alert Dialog</h1>
	<p class="page-desc text-secondary">
		Interruption confirmation dialog requiring an explicit Cancel or Action decision before
		closing.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="destructive"
		demos={demos}
		title="Destructive Confirmation"
		description="Backdrop clicks do not dismiss an alert dialog; the user must pick Cancel, Escape, or the confirmation action."
		align="top"
	>
		<div class="box gap-md xcenter">
			<AlertDialog.Root bind:open={destructiveOpen}>
				<AlertDialog.Trigger variant="danger">
					<Icon icon={luTrash2} />
					<span>Delete Snapshot</span>
				</AlertDialog.Trigger>
				<AlertDialog.Portal>
					<AlertDialog.Overlay />
					<AlertDialog.Content>
						<AlertDialog.Header>
							<AlertDialog.Title>Delete production snapshot?</AlertDialog.Title>
							<AlertDialog.Description>
								This permanently removes snapshot #042 and cannot be undone from backups.
							</AlertDialog.Description>
						</AlertDialog.Header>
						<AlertDialog.Body>
							<p class="text-body-sm text-secondary">
								Clicking outside the dialog panel is ignored to prevent accidental dismissal.
							</p>
						</AlertDialog.Body>
						<AlertDialog.Footer>
							<AlertDialog.Cancel onclick={handleDestructiveCancel}>Keep Snapshot</AlertDialog.Cancel>
							<AlertDialog.Action variant="danger" onclick={handleDestructiveConfirm}>
								Delete Permanently
							</AlertDialog.Action>
						</AlertDialog.Footer>
					</AlertDialog.Content>
				</AlertDialog.Portal>
			</AlertDialog.Root>

			<div class="row ycenter wrap xcenter gap-sm text-sm text-secondary">
				<span>Status:</span>
				<span
					class="px-sm py-xs round text-xs weight-500"
					data-tone={deletedCount > 0 && destructiveOutcome.startsWith('Deleted')
						? 'danger'
						: 'neutral'}
				>
					{destructiveOutcome}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="All four Fractalstyler overlay surfaces rendered on AlertDialog.Content."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-sm">
			{#each OVERLAY_SURFACES as surface (surface)}
				<AlertDialog.Root
					open={openSurface === surface}
					onOpenChange={(next) => {
						openSurface = next ? surface : null;
					}}
				>
					<AlertDialog.Trigger variant="outline">{surface}</AlertDialog.Trigger>
					<AlertDialog.Portal>
						<AlertDialog.Overlay />
						<AlertDialog.Content {surface}>
							<AlertDialog.Header>
								<AlertDialog.Title>Surface: {surface}</AlertDialog.Title>
								<AlertDialog.Description>
									Alert confirmation styled with Fractalstyler's .{surface} container recipe.
								</AlertDialog.Description>
							</AlertDialog.Header>
							<AlertDialog.Footer>
								<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
								<AlertDialog.Action onclick={() => (openSurface = null)}>Continue</AlertDialog.Action>
							</AlertDialog.Footer>
						</AlertDialog.Content>
					</AlertDialog.Portal>
				</AlertDialog.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes-and-widths"
		demos={demos}
		title="Shapes & Widths"
		description="Inspect container corner shapes alongside self-indicative width-* rungs."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each CONTAINER_SHAPES as shape (shape)}
					<Button.Root
						variant={shape === activeShape ? 'primary' : 'outline'}
						size="h-bs"
						onclick={() => openGeometry(shape, activeWidth)}
					>
						shape: {shape}
					</Button.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<Button.Root
						variant={width === activeWidth ? 'secondary' : 'outline'}
						size="h-bs"
						onclick={() => openGeometry(activeShape, width)}
					>
						{width}
					</Button.Root>
				{/each}
			</div>
		</div>

		<AlertDialog.Root bind:open={geometryOpen}>
			<AlertDialog.Portal>
				<AlertDialog.Overlay />
				<AlertDialog.Content shape={activeShape} width={activeWidth}>
					<AlertDialog.Header>
						<AlertDialog.Title>{activeShape} · {activeWidth}</AlertDialog.Title>
						<AlertDialog.Description>
							Confirmation width resolves from Fractalstyler container measures.
						</AlertDialog.Description>
					</AlertDialog.Header>
					<AlertDialog.Footer>
						<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
						<AlertDialog.Action onclick={() => (geometryOpen = false)}>Confirm</AlertDialog.Action>
					</AlertDialog.Footer>
				</AlertDialog.Content>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	</PreviewStage>

	<PreviewStage
		demo="controller"
		demos={demos}
		title="Alert Dialog Controller"
		description="Imperatively await a confirmed or cancelled user choice via createAlertDialogController()."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter gap-sm">
				<Button.Root variant="primary" onclick={() => runControlledAlert('Revoke API Token')}>
					Run Controlled Prompt
				</Button.Root>
				<Button.Root variant="outline" onclick={() => runControlledAlert('Purge Cache')}>
					Prompt with Alt Payload
				</Button.Root>
			</div>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Result:</span>
				<span
					class="px-sm py-xs round text-xs weight-500"
					data-tone={controllerOutcome.startsWith('Confirmed') ? 'success' : 'neutral'}
				>
					{controllerOutcome}
				</span>
			</div>
		</div>

		<AlertDialog.Root {controller}>
			<AlertDialog.Portal>
				<AlertDialog.Overlay />
				<AlertDialog.Content width="width-sm">
					<AlertDialog.Header>
						<AlertDialog.Title>
							{controller.payload?.target ?? 'Confirm operation'}?
						</AlertDialog.Title>
						<AlertDialog.Description>
							Awaited imperatively from createAlertDialogController().
						</AlertDialog.Description>
					</AlertDialog.Header>
					<AlertDialog.Footer>
						<Button.Root variant="outline" onclick={() => controller.close('cancelled', 'action')}>
							Cancel
						</Button.Root>
						<Button.Root variant="danger" onclick={() => controller.close('confirmed', 'action')}>
							Confirm Action
						</Button.Root>
					</AlertDialog.Footer>
				</AlertDialog.Content>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
