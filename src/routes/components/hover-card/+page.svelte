<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luPin, luX } from '@fractaldesign/icons/lucide';
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { HoverCard } from '@fractaldesign/fractalsvelte-ui/hover-card';
	import { OVERLAY_SURFACES, SIDES, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/hover-card/api.md?raw';
	import comments from '../../../lib/components/hover-card/comments.md?raw';
	import demos from '../../../lib/components/hover-card/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let pinnedOpen = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Hover Card</h1>
	<p class="page-desc text-secondary">
		Preview cards that surface on pointer hover or keyboard focus, without stealing focus from the
		reader.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="inline-cards"
		demos={demos}
		title="Inline Preview Cards"
		description="Hover or focus an inline trigger to reveal a profile or package card after a short delay."
		align="top"
	>
		<p class="text-body-sm text-secondary width-md ta-l">
			Built on
			<HoverCard.Root>
				<HoverCard.Trigger textColor="text-primary">Fractalstyler</HoverCard.Trigger>
				<HoverCard.Portal>
					<HoverCard.Content>
						<HoverCard.Arrow />
						<div class="row ytop gap-md">
							<Avatar.Root size="h-xl">
								<Avatar.Image src="/avatar-demo.png" alt="Fractalstyler" />
								<Avatar.Fallback>FS</Avatar.Fallback>
							</Avatar.Root>
							<div class="box gap-sm min0">
								<span class="text-sm weight-600 text-primary">Fractalstyler</span>
								<p class="text-xs text-secondary">
									Closed-world utility vocabulary: every class on this card is a registry token.
								</p>
								<div class="row wrap gap-md text-xs text-muted font-mono">
									<span>673 classes</span>
									<span>0 runtime</span>
								</div>
							</div>
						</div>
					</HoverCard.Content>
				</HoverCard.Portal>
			</HoverCard.Root>
			with headless state from
			<HoverCard.Root openDelay={120} closeDelay={80}>
				<HoverCard.Trigger textColor="text-primary">bits-ui v2.23</HoverCard.Trigger>
				<HoverCard.Portal>
					<HoverCard.Content>
						<HoverCard.Arrow />
						<div class="box gap-sm">
							<span class="text-sm weight-600 text-primary">Bits UI Primitives</span>
							<p class="text-xs text-secondary">
								Runes-native positioning, delayed unmount, and hover-aware focus trapping.
							</p>
							<span class="text-xs text-muted font-mono">MIT · Svelte 5</span>
						</div>
					</HoverCard.Content>
				</HoverCard.Portal>
			</HoverCard.Root>
			for pointer timing and placement.
		</p>
	</PreviewStage>

	<PreviewStage
		demo="sides"
		demos={demos}
		title="Sides"
		description="Hover cards placed across top, right, bottom, and left anchor sides."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each SIDES as side (side)}
				<HoverCard.Root>
					<HoverCard.Trigger textColor="text-primary">card: {side}</HoverCard.Trigger>
					<HoverCard.Portal>
						<HoverCard.Content {side} width="width-xs">
							<HoverCard.Arrow />
							<span class="text-sm weight-600 text-primary">Side: {side}</span>
							<p class="text-xs text-secondary">Anchored on the {side} edge of the trigger.</p>
						</HoverCard.Content>
					</HoverCard.Portal>
				</HoverCard.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Overlay surfaces and width-* rungs applied to hover cards."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-lg">
				{#each OVERLAY_SURFACES as surface (surface)}
					<HoverCard.Root>
						<HoverCard.Trigger textColor="text-primary">{surface}</HoverCard.Trigger>
						<HoverCard.Portal>
							<HoverCard.Content {surface} width="width-sm">
								<HoverCard.Arrow />
								<span class="text-sm weight-600 text-primary">Surface: {surface}</span>
								<p class="text-xs text-secondary">
									Card rendered with Fractalstyler's .{surface} overlay style.
								</p>
							</HoverCard.Content>
						</HoverCard.Portal>
					</HoverCard.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-lg">
				{#each DEMO_WIDTHS as width (width)}
					<HoverCard.Root>
						<HoverCard.Trigger textColor="text-primary">{width}</HoverCard.Trigger>
						<HoverCard.Portal>
							<HoverCard.Content {width}>
								<HoverCard.Arrow />
								<span class="text-sm weight-600 text-primary">{width}</span>
								<p class="text-xs text-secondary">Card width constrained to the {width} rung.</p>
							</HoverCard.Content>
						</HoverCard.Portal>
					</HoverCard.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="pinned-and-controlled"
		demos={demos}
		title="Pinned & Controlled"
		description="Press pins the card open; bind:open and HoverCard.Close drive the same state programmatically."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Button.Root
				variant={pinnedOpen ? 'primary' : 'outline'}
				size="h-bs"
				onclick={() => (pinnedOpen = !pinnedOpen)}
			>
				<Icon icon={luPin} size={15} />
				<span>{pinnedOpen ? 'Release Card' : 'Pin Card'}</span>
			</Button.Root>

			<HoverCard.Root bind:open={pinnedOpen} openDelay={120} closeDelay={400}>
				<HoverCard.Trigger textColor="text-primary">v0.1.0 release notes</HoverCard.Trigger>
				<HoverCard.Portal>
					<HoverCard.Content side="right" width="width-sm">
						<HoverCard.Arrow />
						<div class="row ycenter xbetween gap-sm">
							<span class="text-sm weight-600 text-primary">Release v0.1.0</span>
							<HoverCard.Close iconOnly aria-label="Close hover card">
								<Icon icon={luX} size={14} />
							</HoverCard.Close>
						</div>
						<p class="text-xs text-secondary">
							Controlled open state is currently {String(pinnedOpen)}.
						</p>
						<span class="text-xs text-muted font-mono">69 families · gates green</span>
					</HoverCard.Content>
				</HoverCard.Portal>
			</HoverCard.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
