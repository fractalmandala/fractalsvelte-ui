<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBell, luBookmark, luSettings, luShare2 } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Tooltip } from '@fractaldesign/fractalsvelte-ui/tooltip';
	import {
		CONTROL_SHAPES,
		OVERLAY_SURFACES,
		SIDES
	} from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/tooltip/api.md?raw';
	import comments from '../../../lib/components/tooltip/comments.md?raw';
	import demos from '../../../lib/components/tooltip/demos.md?raw';

	let controlledOpen = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Tooltip</h1>
	<p class="page-desc text-secondary">
		Accessible hover and keyboard-focus hint bubble with automatic placement flipping and arrows.
	</p>
</header>

<article class="page-content">
	<Tooltip.Provider delayDuration={0} skipDelayDuration={200}>
		<PreviewStage
			demo="sides"
			demos={demos}
			title="Sides"
			description="Hover or focus any button to display a directional tooltip across all four sides."
			align="top"
		>
			<div class="row wrap xcenter ycenter gap-sm">
				{#each SIDES as side (side)}
					<Tooltip.Root>
						<Tooltip.Trigger variant="outline">{side}</Tooltip.Trigger>
						<Tooltip.Portal>
							<Tooltip.Content {side}>
								Anchored to {side}
								<Tooltip.Arrow />
							</Tooltip.Content>
						</Tooltip.Portal>
					</Tooltip.Root>
				{/each}
			</div>
		</PreviewStage>

		<PreviewStage
			demo="surfaces-and-shapes"
			demos={demos}
			title="Surfaces & Shapes"
			description="Compare the default inverted tooltip with overlay surfaces and every corner shape."
			align="top"
		>
			<div class="box gap-md xcenter">
				<div class="row wrap xcenter ycenter gap-sm">
					<Tooltip.Root>
						<Tooltip.Trigger variant="secondary">default (inverted)</Tooltip.Trigger>
						<Tooltip.Portal>
							<Tooltip.Content>
								High-contrast inverted tooltip
								<Tooltip.Arrow />
							</Tooltip.Content>
						</Tooltip.Portal>
					</Tooltip.Root>

					{#each OVERLAY_SURFACES as surface (surface)}
						<Tooltip.Root>
							<Tooltip.Trigger variant="outline">{surface}</Tooltip.Trigger>
							<Tooltip.Portal>
								<Tooltip.Content {surface}>
									Surface: {surface}
									<Tooltip.Arrow />
								</Tooltip.Content>
							</Tooltip.Portal>
						</Tooltip.Root>
					{/each}
				</div>

				<div class="row wrap xcenter ycenter gap-sm">
					{#each CONTROL_SHAPES as shape (shape)}
						<Tooltip.Root>
							<Tooltip.Trigger variant="outline" size="h-bs">{shape}</Tooltip.Trigger>
							<Tooltip.Portal>
								<Tooltip.Content {shape}>
									Shape: {shape}
									<Tooltip.Arrow />
								</Tooltip.Content>
							</Tooltip.Portal>
						</Tooltip.Root>
					{/each}
				</div>
			</div>
		</PreviewStage>

		<PreviewStage
			demo="icon-triggers"
			demos={demos}
			title="Icon Triggers"
			description="Icon-only Button.Root actions composed into Tooltip.Trigger via child snippets."
			align="top"
		>
			<div class="row wrap xcenter ycenter gap-sm">
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button.Root {...props} variant="outline" iconOnly aria-label="Notifications">
								<Icon icon={luBell} />
							</Button.Root>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Portal>
						<Tooltip.Content>
							Notifications
							<Tooltip.Arrow />
						</Tooltip.Content>
					</Tooltip.Portal>
				</Tooltip.Root>

				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button.Root {...props} variant="outline" iconOnly aria-label="Bookmark">
								<Icon icon={luBookmark} />
							</Button.Root>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Portal>
						<Tooltip.Content>
							Save Bookmark
							<Tooltip.Arrow />
						</Tooltip.Content>
					</Tooltip.Portal>
				</Tooltip.Root>

				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button.Root {...props} variant="outline" iconOnly aria-label="Share link">
								<Icon icon={luShare2} />
							</Button.Root>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Portal>
						<Tooltip.Content>
							Share Component
							<Tooltip.Arrow />
						</Tooltip.Content>
					</Tooltip.Portal>
				</Tooltip.Root>

				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button.Root {...props} variant="outline" iconOnly aria-label="Settings">
								<Icon icon={luSettings} />
							</Button.Root>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Portal>
						<Tooltip.Content>
							Open Preferences
							<Tooltip.Arrow />
						</Tooltip.Content>
					</Tooltip.Portal>
				</Tooltip.Root>
			</div>
		</PreviewStage>
	</Tooltip.Provider>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Controlled Tooltip"
		description="Open and close state driven via bind:open from an external control."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Button.Root
				variant={controlledOpen ? 'primary' : 'outline'}
				size="h-bs"
				onclick={() => (controlledOpen = !controlledOpen)}
			>
				{controlledOpen ? 'Hide Tooltip' : 'Show Tooltip'}
			</Button.Root>

			<Tooltip.Root bind:open={controlledOpen}>
				<Tooltip.Trigger variant="secondary">Anchor Button</Tooltip.Trigger>
				<Tooltip.Portal>
					<Tooltip.Content side="right" width="width-xs">
						Controlled state: open = {controlledOpen}
						<Tooltip.Arrow />
					</Tooltip.Content>
				</Tooltip.Portal>
			</Tooltip.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
