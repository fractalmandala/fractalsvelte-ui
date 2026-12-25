<script lang="ts">
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { LinkPreview } from '@fractaldesign/fractalsvelte-ui/link-preview';
	import {
		OVERLAY_SURFACES,
		SIDES,
		type Width
	} from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/link-preview/api.md?raw';
	import comments from '../../../lib/components/link-preview/comments.md?raw';
	import demos from '../../../lib/components/link-preview/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let controlledOpen = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Link Preview</h1>
	<p class="page-desc text-secondary">
		Hover and focus preview cards attached to inline anchor links before navigating away.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="inline-card"
		demos={demos}
		title="Inline Rich Cards"
		description="Hover or focus inline links inside copy to reveal a profile or package preview card."
		align="top"
	>
		<p class="text-body-sm text-secondary width-md ta-l">
			Built by
			<LinkPreview.Root openDelay={80} closeDelay={120}>
				<LinkPreview.Trigger href="#fractaldesign">@fractaldesign</LinkPreview.Trigger>
				<LinkPreview.Portal>
					<LinkPreview.Content width="width-sm">
						<LinkPreview.Arrow />
						<div class="row ytop gap-md">
							<Avatar.Root size="h-xl">
								<Avatar.Image src="/avatar-demo.png" alt="Fractal Design Studio" />
								<Avatar.Fallback>FD</Avatar.Fallback>
							</Avatar.Root>
							<div class="box gap-sm min0">
								<span class="text-sm weight-600 text-primary">Fractal Design Studio</span>
								<p class="text-xs text-secondary">
									Closed-world Svelte 5 UI primitives backed by Bits UI and Fractalstyler tokens.
								</p>
								<div class="row wrap gap-md text-xs text-muted font-mono">
									<span>24 components</span>
									<span>0 CSS bytes</span>
								</div>
							</div>
						</div>
					</LinkPreview.Content>
				</LinkPreview.Portal>
			</LinkPreview.Root>
			with headless state primitives from
			<LinkPreview.Root openDelay={80} closeDelay={120}>
				<LinkPreview.Trigger href="#bits-ui">bits-ui v2.21</LinkPreview.Trigger>
				<LinkPreview.Portal>
					<LinkPreview.Content width="width-sm">
						<LinkPreview.Arrow />
						<div class="box gap-sm">
							<span class="text-sm weight-600 text-primary">Bits UI Primitives</span>
							<p class="text-xs text-secondary">
								Runes-native accessibility, focus management, and collision positioning.
							</p>
							<span class="text-xs text-muted font-mono">MIT · Svelte 5</span>
						</div>
					</LinkPreview.Content>
				</LinkPreview.Portal>
			</LinkPreview.Root>
			for zero-runtime styling overhead.
		</p>
	</PreviewStage>

	<PreviewStage
		demo="sides"
		demos={demos}
		title="Sides"
		description="Preview cards positioned across top, right, bottom, and left anchor sides."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each SIDES as side (side)}
				<LinkPreview.Root openDelay={80} closeDelay={120}>
					<LinkPreview.Trigger href="#side-{side}">preview: {side}</LinkPreview.Trigger>
					<LinkPreview.Portal>
						<LinkPreview.Content {side} width="width-xs">
							<LinkPreview.Arrow />
							<span class="text-sm weight-600 text-primary">Side: {side}</span>
							<p class="text-xs text-secondary">
								Anchored on the {side} edge relative to the link trigger.
							</p>
						</LinkPreview.Content>
					</LinkPreview.Portal>
				</LinkPreview.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Overlay surfaces and width-* rungs applied to preview cards."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-lg">
				{#each OVERLAY_SURFACES as surface (surface)}
					<LinkPreview.Root openDelay={80} closeDelay={120}>
						<LinkPreview.Trigger href="#surface-{surface}">{surface}</LinkPreview.Trigger>
						<LinkPreview.Portal>
							<LinkPreview.Content {surface} width="width-sm">
								<LinkPreview.Arrow />
								<span class="text-sm weight-600 text-primary">Surface: {surface}</span>
								<p class="text-xs text-secondary">
									Preview card rendered with Fractalstyler's .{surface} overlay style.
								</p>
							</LinkPreview.Content>
						</LinkPreview.Portal>
					</LinkPreview.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-lg">
				{#each DEMO_WIDTHS as width (width)}
					<LinkPreview.Root openDelay={80} closeDelay={120}>
						<LinkPreview.Trigger href="#width-{width}">{width}</LinkPreview.Trigger>
						<LinkPreview.Portal>
							<LinkPreview.Content {width}>
								<LinkPreview.Arrow />
								<span class="text-sm weight-600 text-primary">{width}</span>
								<p class="text-xs text-secondary">
									Card width constrained to the {width} container rung.
								</p>
							</LinkPreview.Content>
						</LinkPreview.Portal>
					</LinkPreview.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Controlled Preview"
		description="Programmatically open and close a link preview card using bind:open."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Button.Root
				variant={controlledOpen ? 'primary' : 'outline'}
				size="h-bs"
				onclick={() => (controlledOpen = !controlledOpen)}
			>
				{controlledOpen ? 'Hide Preview' : 'Show Preview'}
			</Button.Root>

			<LinkPreview.Root bind:open={controlledOpen}>
				<LinkPreview.Trigger href="#controlled">fractalsvelte-ui release notes</LinkPreview.Trigger>
				<LinkPreview.Portal>
					<LinkPreview.Content side="right" width="width-sm">
						<LinkPreview.Arrow />
						<span class="text-sm weight-600 text-primary">Release v0.1.0 Preview</span>
						<p class="text-xs text-secondary">
							Controlled open state is currently {controlledOpen}.
						</p>
					</LinkPreview.Content>
				</LinkPreview.Portal>
			</LinkPreview.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
