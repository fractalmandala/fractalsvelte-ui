<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luSettings, luX } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Popover } from '@fractaldesign/fractalsvelte-ui/popover';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import {
		ALIGNS,
		OVERLAY_SURFACES,
		SIDES,
		type Width
	} from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/popover/api.md?raw';
	import comments from '../../../lib/components/popover/comments.md?raw';
	import demos from '../../../lib/components/popover/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let liveReload = $state(true);
	let compactMode = $state(false);
	let controlledOpen = $state(false);
	let controlledToggleRef = $state<HTMLElement | null>(null);
</script>

<header class="page-header">
	<h1 class="page-title">Popover</h1>
	<p class="page-desc text-secondary">
		Non-modal floating card for contextual forms, quick controls, and click-or-hover overlays.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="interactive"
		demos={demos}
		title="Interactive Controls"
		description="Anchored settings popover containing interactive switches, arrow, and close controls."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Popover.Root>
				<Popover.Trigger variant="primary">
					<Icon icon={luSettings} />
					<span>Display Options</span>
				</Popover.Trigger>
				<Popover.Portal>
					<Popover.Content width="width-sm">
						<Popover.Arrow />
						<div class="row xbetween ycenter gap-sm bb-sub py-xs">
							<span class="text-sm weight-600 text-primary">Workspace Options</span>
							<Popover.Close iconOnly size="h-xs" aria-label="Close popover">
								<Icon icon={luX} size={14} />
							</Popover.Close>
						</div>

						<div class="box gap-sm py-xs">
							<div class="row xbetween ycenter gap-sm">
								<span class="text-sm text-secondary">Live reload</span>
								<Switch.Root bind:checked={liveReload} aria-label="Toggle live reload" />
							</div>
							<div class="row xbetween ycenter gap-sm">
								<span class="text-sm text-secondary">Compact density</span>
								<Switch.Root bind:checked={compactMode} aria-label="Toggle compact density" />
							</div>
						</div>

						<div class="row xright ycenter gap-sm bt-sub py-xs">
							<Popover.Close size="h-sm" variant="outline">Done</Popover.Close>
						</div>
					</Popover.Content>
				</Popover.Portal>
			</Popover.Root>

			<div class="row ycenter wrap xcenter gap-sm text-xs font-mono text-secondary">
				<span>liveReload: {liveReload}</span>
				<span>compact: {compactMode}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sides-and-align"
		demos={demos}
		title="Sides & Alignment"
		description="Open popovers across all four anchor sides and start, center, or end alignment."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each SIDES as side (side)}
					<Popover.Root>
						<Popover.Trigger variant="outline">side: {side}</Popover.Trigger>
						<Popover.Portal>
							<Popover.Content {side} width="width-xs">
								<Popover.Arrow />
								<p class="text-sm weight-500 text-primary">Placed on {side}</p>
								<p class="text-xs text-secondary">
									Collision-aware positioning flips cleanly if viewport bounds are tight.
								</p>
							</Popover.Content>
						</Popover.Portal>
					</Popover.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each ALIGNS as align (align)}
					<Popover.Root>
						<Popover.Trigger variant="secondary" size="h-bs">align: {align}</Popover.Trigger>
						<Popover.Portal>
							<Popover.Content side="bottom" {align} width="width-xs">
								<Popover.Arrow />
								<p class="text-sm weight-500 text-primary">Aligned: {align}</p>
								<p class="text-xs text-secondary">Cross-axis alignment along the anchor edge.</p>
							</Popover.Content>
						</Popover.Portal>
					</Popover.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Compare overlay surfaces and self-indicative width-* rungs inside floating cards."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<Popover.Root>
						<Popover.Trigger variant="outline">{surface}</Popover.Trigger>
						<Popover.Portal>
							<Popover.Content {surface} width="width-sm">
								<Popover.Arrow />
								<p class="text-sm weight-600 text-primary">Surface: {surface}</p>
								<p class="text-xs text-secondary">
									Rendered via Fractalstyler's .{surface} floating overlay recipe.
								</p>
							</Popover.Content>
						</Popover.Portal>
					</Popover.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<Popover.Root>
						<Popover.Trigger variant="outline" size="h-bs">{width}</Popover.Trigger>
						<Popover.Portal>
							<Popover.Content {width}>
								<Popover.Arrow />
								<p class="text-sm weight-600 text-primary">{width}</p>
								<p class="text-xs text-secondary">
									Maximum width clamped using the self-indicative {width} token.
								</p>
							</Popover.Content>
						</Popover.Portal>
					</Popover.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="hover-and-controlled"
		demos={demos}
		title="Hover Trigger & Controlled"
		description="Compare openOnHover pointer activation with controlled bind:open state."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Popover.Root>
				<Popover.Trigger variant="outline" openOnHover openDelay={80} closeDelay={150}>
					Hover or Click Me
				</Popover.Trigger>
				<Popover.Portal>
					<Popover.Content width="width-xs">
						<Popover.Arrow />
						<p class="text-sm weight-500 text-primary">Hover-enabled Popover</p>
						<p class="text-xs text-secondary">Opens after 80ms on pointer enter or on click.</p>
					</Popover.Content>
				</Popover.Portal>
			</Popover.Root>

			<Button.Root
				bind:ref={controlledToggleRef}
				variant={controlledOpen ? 'primary' : 'outline'}
				size="h-bs"
				onclick={() => (controlledOpen = !controlledOpen)}
			>
				{controlledOpen ? 'Close Controlled' : 'Open Controlled'}
			</Button.Root>

			<Popover.Root bind:open={controlledOpen}>
				<Popover.Trigger variant="secondary">Controlled Anchor</Popover.Trigger>
				<Popover.Portal>
					<Popover.Content
						side="right"
						width="width-xs"
						onInteractOutside={(event) => {
							const target = event.target;
							if (target instanceof Node && controlledToggleRef?.contains(target)) {
								event.preventDefault();
							}
						}}
					>
						<Popover.Arrow />
						<div class="row xbetween ycenter gap-sm">
							<span class="text-sm weight-500 text-primary">Controlled: {controlledOpen}</span>
							<Popover.Close size="h-xs" variant="outline">Close</Popover.Close>
						</div>
					</Popover.Content>
				</Popover.Portal>
			</Popover.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
