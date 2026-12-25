<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import {
		Drawer,
		createDrawerController,
		DRAWER_SIDES,
		type DrawerSide
	} from '@fractaldesign/fractalsvelte-ui/drawer';
	import type { Size, Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/drawer/api.md?raw';
	import comments from '../../../lib/components/drawer/comments.md?raw';
	import demos from '../../../lib/components/drawer/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-sm', 'width-md', 'width-bs', 'width-lg'];
	const DEMO_HEIGHTS: readonly Size[] = ['h-md', 'h-lg', 'h-xl', 'h-2xl'];

	interface ContactPayload {
		name: string;
		role: string;
	}

	let side = $state<DrawerSide>('end');
	let sizeOpen = $state(false);
	let activeWidth = $state<Width>('width-md');
	let activeHeight = $state<Size>('h-2xl');

	let dismissible = $state(false);
	let dismissBlockedCount = $state(0);
	let persistentLogs = $state<string[]>([]);

	const detailController = createDrawerController<ContactPayload, void>();
	let detailLogs = $state<string[]>([]);

	function logPersistent(entry: string) {
		persistentLogs = [entry, ...persistentLogs].slice(0, 12);
	}

	async function openDetail(name: string, role: string) {
		detailLogs = [`Opened sheet for: ${name}`, ...detailLogs].slice(0, 12);
		await detailController.open({ payload: { name, role } });
		detailLogs = [`Sheet closed: ${name}`, ...detailLogs].slice(0, 12);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Drawer</h1>
	<p class="page-desc text-secondary">
		Side-anchised sheet built on Bits UI Dialog: slides from any edge, with pinned chrome, an
		imperative controller, and a dismissal guard.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="sides"
		demos={demos}
		title="Edges"
		description="The same sheet anchored to start, end, top, and bottom. Each opens flush to its edge and slides in."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-sm">
			{#each DRAWER_SIDES as edge (edge)}
				<Drawer.Root>
					<Drawer.Trigger variant="outline">side: {edge}</Drawer.Trigger>
					<Drawer.Portal>
						<Drawer.Overlay />
						<Drawer.Content side={edge}>
							<div class="row xbetween ytop gap-sm">
								<Drawer.Header class="min0">
									<Drawer.Title>Drawer · {edge}</Drawer.Title>
									<Drawer.Description>
										Anchored via the .dialog.sheet.at-* placement recipe.
									</Drawer.Description>
								</Drawer.Header>
								<Drawer.Close iconOnly aria-label="Close drawer">
									<Icon icon={luX} />
								</Drawer.Close>
							</div>
							<Drawer.Body>
								<p class="text-body-sm text-secondary">
									Side sheets stretch to the full viewport height; top and bottom sheets stretch
									to the full viewport width.
								</p>
							</Drawer.Body>
							<Drawer.Footer>
								<Drawer.Close variant="primary">Done</Drawer.Close>
							</Drawer.Footer>
						</Drawer.Content>
					</Drawer.Portal>
				</Drawer.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Pick an edge, then a width rung for side drawers or a height rung for top and bottom sheets."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each DRAWER_SIDES as edge (edge)}
					<Button.Root
						variant={edge === side ? 'primary' : 'outline'}
						size="h-bs"
						onclick={() => (side = edge)}
					>
						side: {edge}
					</Button.Root>
				{/each}
			</div>

			{#if side === 'start' || side === 'end'}
				<div class="row wrap xcenter ycenter gap-sm">
					{#each DEMO_WIDTHS as width (width)}
						<Button.Root
							variant={width === activeWidth ? 'secondary' : 'outline'}
							size="h-bs"
							onclick={() => (activeWidth = width)}
						>
							{width}
						</Button.Root>
					{/each}
				</div>
			{:else}
				<div class="row wrap xcenter ycenter gap-sm">
					{#each DEMO_HEIGHTS as height (height)}
						<Button.Root
							variant={height === activeHeight ? 'secondary' : 'outline'}
							size="h-bs"
							onclick={() => (activeHeight = height)}
						>
							{height}
						</Button.Root>
					{/each}
				</div>
			{/if}

			<Button.Root variant="primary" onclick={() => (sizeOpen = true)}>Open Sized Sheet</Button.Root>
		</div>

		<Drawer.Root bind:open={sizeOpen}>
			<Drawer.Portal>
				<Drawer.Overlay />
				<Drawer.Content {side} width={activeWidth} height={activeHeight}>
					<Drawer.Header>
						<Drawer.Title>{side} sheet</Drawer.Title>
						<Drawer.Description>
							{side === 'start' || side === 'end' ? activeWidth : activeHeight}
						</Drawer.Description>
					</Drawer.Header>
					<Drawer.Body>
						<p class="text-body-sm text-secondary">
							The width rung applies on the sides and the height rung applies on top and bottom;
							the unused axis always spans the viewport.
						</p>
					</Drawer.Body>
					<Drawer.Footer>
						<Drawer.Close variant="primary">Done</Drawer.Close>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	</PreviewStage>

	<PreviewStage
		demo="scrolling"
		demos={demos}
		title="Pinned Chrome, Scrollable Body"
		description="Header and footer stay pinned while the body scrolls inside the sheet."
		align="top"
	>
		<Drawer.Root>
			<Drawer.Trigger variant="outline">Open Filters</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Overlay />
				<Drawer.Content side="start" width="width-sm" shape="rect">
					<Drawer.Header>
						<Drawer.Title>Filters</Drawer.Title>
						<Drawer.Description>Apply filters to the project list.</Drawer.Description>
					</Drawer.Header>
					<Drawer.Body class="gap-md">
						{#each Array(14) as _, i (i)}
							<label class="row ycenter gap-sm pointer">
								<input type="checkbox" checked={i % 3 === 0} />
								<span class="text-sm text-secondary">Filter rule number {i + 1}</span>
							</label>
						{/each}
					</Drawer.Body>
					<Drawer.Footer>
						<Drawer.Close variant="outline">Reset</Drawer.Close>
						<Drawer.Close variant="primary">Apply</Drawer.Close>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	</PreviewStage>

	<PreviewStage
		demo="persistent"
		demos={demos}
		title="Dismissal Guard"
		description="Unchecking dismissal blocks Escape and backdrop clicks and reports them through onDismissAttempt."
		logs={persistentLogs}
		align="top"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm pointer">
				<input
					type="checkbox"
					bind:checked={dismissible}
					onchange={() => {
						dismissBlockedCount = 0;
					}}
				/>
				<span class="text-sm text-secondary">Allow Escape / backdrop click</span>
			</label>
		{/snippet}

		<Drawer.Root
			onOpenChange={(next) =>
				logPersistent(next ? 'Opened persistent sheet' : 'Closed persistent sheet')}
		>
			<Drawer.Trigger variant="primary">Open Unsaved Draft</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Overlay />
				<Drawer.Content
					side="bottom"
					height="h-xl"
					{dismissible}
					onDismissAttempt={(reason) => {
						dismissBlockedCount += 1;
						logPersistent(`Blocked ${reason} dismissal`);
					}}
				>
					<Drawer.Header>
						<Drawer.Title>Finish your draft before closing</Drawer.Title>
						<Drawer.Description>
							{#if dismissBlockedCount > 0}
								Dismissal blocked {dismissBlockedCount}× — use an explicit action.
							{:else if !dismissible}
								Escape and backdrop clicks are blocked right now.
							{:else}
								Escape and backdrop clicks are allowed right now.
							{/if}
						</Drawer.Description>
					</Drawer.Header>
					<Drawer.Footer>
						<Drawer.Close variant="outline">Discard</Drawer.Close>
						<Drawer.Close variant="primary">Save Draft</Drawer.Close>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	</PreviewStage>

	<PreviewStage
		demo="controller"
		demos={demos}
		title="Drawer Controller"
		description="Opens a shared detail sheet from code with createDrawerController() and a typed payload."
		logs={detailLogs}
		align="top"
	>
		<div class="row wrap xcenter gap-sm">
			<Button.Root variant="outline" onclick={() => openDetail('Amrit', 'Design')}>
				Amrit · Design
			</Button.Root>
			<Button.Root variant="outline" onclick={() => openDetail('Ravi', 'Engineering')}>
				Ravi · Engineering
			</Button.Root>
		</div>

		<Drawer.Root controller={detailController}>
			<Drawer.Portal>
				<Drawer.Overlay />
				<Drawer.Content side="end" width="width-sm">
					<div class="row xbetween ytop gap-sm">
						<Drawer.Header class="min0">
							<Drawer.Title>{detailController.payload?.name ?? 'Unknown'}</Drawer.Title>
							<Drawer.Description>
								{detailController.payload?.role ?? 'No role'} · opened from code.
							</Drawer.Description>
						</Drawer.Header>
						<Drawer.Close iconOnly aria-label="Close drawer">
							<Icon icon={luX} />
						</Drawer.Close>
					</div>
					<Drawer.Body>
						<p class="text-body-sm text-secondary">
							The controller promise resolves once the sheet closes, so callers can await the
							interaction.
						</p>
					</Drawer.Body>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
