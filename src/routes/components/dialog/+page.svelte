<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Dialog, createDialogController } from '@fractaldesign/fractalsvelte-ui/dialog';
	import {
		CONTAINER_SHAPES,
		OVERLAY_SURFACES,
		type ContainerShape,
		type Width
	} from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/dialog/api.md?raw';
	import comments from '../../../lib/components/dialog/comments.md?raw';
	import demos from '../../../lib/components/dialog/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = [
		'width-xs',
		'width-sm',
		'width-md',
		'width-bs',
		'width-lg'
	];

	interface ConfirmPayload {
		action: string;
	}

	let geometryOpen = $state(false);
	let activeShape = $state<ContainerShape>('modern');
	let activeWidth = $state<Width>('width-md');

	let dismissible = $state(false);
	let dismissBlockedCount = $state(0);
	let lastBlockedReason = $state<'escape' | 'outside' | null>(null);
	let guardLogs = $state<string[]>([]);

	let parentOpen = $state(false);
	let nestedOpen = $state(false);

	const confirmController = createDialogController<ConfirmPayload, 'confirmed' | 'cancelled'>();
	let lastOutcome = $state<string>('None yet');
	let controllerLogs = $state<string[]>([]);

	function openGeometry(nextShape: ContainerShape, nextWidth: Width) {
		activeShape = nextShape;
		activeWidth = nextWidth;
		geometryOpen = true;
	}

	function resetGuardTracking() {
		dismissBlockedCount = 0;
		lastBlockedReason = null;
	}

	function logGuard(entry: string) {
		guardLogs = [entry, ...guardLogs].slice(0, 12);
	}

	async function runConfirm(action: string) {
		controllerLogs = [`Opened controller for: ${action}`, ...controllerLogs].slice(0, 12);
		const result = await confirmController.open({ payload: { action } });
		if (result.returnValue === 'confirmed') {
			lastOutcome = `Confirmed: ${action}`;
			controllerLogs = [`Confirmed: ${action}`, ...controllerLogs].slice(0, 12);
		} else {
			lastOutcome = `Cancelled: ${action} (${result.reason})`;
			controllerLogs = [
				`Cancelled: ${action} (${result.reason})`,
				...controllerLogs
			].slice(0, 12);
		}
	}
</script>

<header class="page-header">
	<h1 class="page-title">Dialog</h1>
	<p class="page-desc text-secondary">
		Modal dialog with focus trapping, scroll lock, nested depth shift, dismissal guard, and an
		imperative controller.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="Open each dialog to inspect elevated, overlayed, paneled, and glass surface treatments."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-sm">
			{#each OVERLAY_SURFACES as surface (surface)}
				<Dialog.Root>
					<Dialog.Trigger variant="outline">{surface}</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay />
						<Dialog.Content {surface}>
							<div class="row xbetween ytop gap-sm">
								<Dialog.Header class="min0">
									<Dialog.Title>Surface: {surface}</Dialog.Title>
									<Dialog.Description>
										Rendered using Fractalstyler's .{surface} overlay container class.
									</Dialog.Description>
								</Dialog.Header>
								<Dialog.Close iconOnly aria-label="Close dialog">
									<Icon icon={luX} />
								</Dialog.Close>
							</div>
							<Dialog.Body>
								<p class="text-body-sm text-secondary">
									Switch light and dark mode or change themes in the header to compare backdrop
									contrast and border elevation across surfaces.
								</p>
							</Dialog.Body>
							<Dialog.Footer>
								<Dialog.Close variant="outline">Close</Dialog.Close>
							</Dialog.Footer>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes-and-widths"
		demos={demos}
		title="Shapes & Widths"
		description="Inspect every container corner shape and width step from width-xs to width-lg."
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

		<Dialog.Root bind:open={geometryOpen}>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content shape={activeShape} width={activeWidth}>
					<div class="row xbetween ytop gap-sm">
						<Dialog.Header class="min0">
							<Dialog.Title>{activeShape} · {activeWidth}</Dialog.Title>
							<Dialog.Description>
								Container geometry respects narrow mobile viewports with safe outer gutters.
							</Dialog.Description>
						</Dialog.Header>
						<Dialog.Close iconOnly aria-label="Close dialog">
							<Icon icon={luX} />
						</Dialog.Close>
					</div>
					<Dialog.Body>
						<p class="text-body-sm text-secondary">
							Selected shape is <code>{activeShape}</code> and maximum width is
							<code>{activeWidth}</code>.
						</p>
					</Dialog.Body>
					<Dialog.Footer>
						<Dialog.Close variant="primary">Done</Dialog.Close>
					</Dialog.Footer>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</PreviewStage>

	<PreviewStage
		demo="dismissal-guard"
		demos={demos}
		title="Dismissal Guard"
		description="Unchecking dismissal locks Escape and backdrop clicks while notifying onDismissAttempt."
		logs={guardLogs}
		align="top"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm pointer">
				<input type="checkbox" bind:checked={dismissible} onchange={resetGuardTracking} />
				<span class="text-sm text-secondary">Allow Escape / outside click</span>
			</label>
		{/snippet}

		<Dialog.Root
			onOpenChange={(next) => {
				resetGuardTracking();
				logGuard(next ? 'Opened guarded dialog' : 'Closed guarded dialog');
			}}
		>
			<Dialog.Trigger variant="primary">Open Guarded Dialog</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content
					{dismissible}
					onDismissAttempt={(reason) => {
						dismissBlockedCount += 1;
						lastBlockedReason = reason;
						logGuard(`Blocked ${reason} dismissal`);
					}}
				>
					<Dialog.Header>
						<Dialog.Title>Release Checklist — v0.1.0</Dialog.Title>
						<Dialog.Description>
							Use the explicit Cancel or Acknowledge action when dismissal is locked.
						</Dialog.Description>
					</Dialog.Header>

					<Dialog.Body class="max-h-xs">
						{#if !dismissible}
							<div
								class="pad-sm mincurved text-sm weight-500"
								data-tone={dismissBlockedCount > 0 ? 'danger' : 'warning'}
								role="status"
							>
								{#if dismissBlockedCount > 0}
									Blocked {lastBlockedReason === 'escape' ? 'Escape key' : 'outside click'}
									({dismissBlockedCount}×) — use Cancel or Acknowledge to close.
								{:else}
									Dismissal guard active: pressing Escape or clicking outside is blocked.
								{/if}
							</div>
						{/if}

						<p class="text-body-sm text-secondary">
							Focus stays trapped inside the open dialog and background page scrolling pauses
							until an explicit action closes it.
						</p>
					</Dialog.Body>

					<Dialog.Footer>
						<Dialog.Close variant="outline">Cancel</Dialog.Close>
						<Dialog.Close variant="primary">Acknowledge</Dialog.Close>
					</Dialog.Footer>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</PreviewStage>

	<PreviewStage
		demo="nested"
		demos={demos}
		title="Nested Dialogs"
		description="Opening a confirmation dialog inside another shifts and scales the parent back."
		align="top"
	>
		<Dialog.Root bind:open={parentOpen}>
			<Dialog.Trigger variant="outline">Open Project Settings</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content width="width-md">
					<Dialog.Header>
						<Dialog.Title>Project Settings</Dialog.Title>
						<Dialog.Description>Manage environment access and deployment targets.</Dialog.Description>
					</Dialog.Header>

					<Dialog.Body>
						<p class="text-body-sm text-secondary">
							Rotate signing credentials inside a nested confirmation dialog.
						</p>
						<Dialog.Root bind:open={nestedOpen}>
							<Dialog.Trigger variant="danger" class="wmax">Rotate Signing Keys…</Dialog.Trigger>
							<Dialog.Portal>
								<Dialog.Overlay />
								<Dialog.Content width="width-sm">
									<Dialog.Header>
										<Dialog.Title>Confirm Key Rotation</Dialog.Title>
										<Dialog.Description>
											Existing deploy tokens will expire immediately.
										</Dialog.Description>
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
	</PreviewStage>

	<PreviewStage
		demo="controller"
		demos={demos}
		title="Dialog Controller"
		description="Opens a shared dialog with payload and awaits a typed return value."
		logs={controllerLogs}
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter gap-sm">
				<Button.Root variant="primary" onclick={() => runConfirm('Publish v0.1.0')}>
					Open from Code
				</Button.Root>
				<Button.Root variant="outline" onclick={() => runConfirm('Archive Draft')}>
					Open with Other Payload
				</Button.Root>
			</div>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Last result:</span>
				<span
					class="px-sm py-xs round text-xs weight-500"
					data-tone={lastOutcome.startsWith('Confirmed') ? 'success' : 'neutral'}
				>
					{lastOutcome}
				</span>
			</div>
		</div>

		<Dialog.Root controller={confirmController}>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content width="width-sm">
					<Dialog.Header>
						<Dialog.Title>
							{confirmController.payload?.action ?? 'Confirm action'}?
						</Dialog.Title>
						<Dialog.Description>
							Opened via createDialogController() from outside this dialog.
						</Dialog.Description>
					</Dialog.Header>
					<Dialog.Footer>
						<Button.Root
							variant="outline"
							onclick={() => confirmController.close('cancelled', 'action')}
						>
							Cancel
						</Button.Root>
						<Button.Root
							variant="primary"
							onclick={() => confirmController.close('confirmed', 'action')}
						>
							Confirm
						</Button.Root>
					</Dialog.Footer>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
