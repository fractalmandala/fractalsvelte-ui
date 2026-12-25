<script lang="ts">
	import { Carousel } from '@fractaldesign/fractalsvelte-ui/carousel';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/carousel/api.md?raw';
	import comments from '../../../lib/components/carousel/comments.md?raw';
	import demos from '../../../lib/components/carousel/demos.md?raw';

	let basicIndex = $state(0);
	let autoplayIndex = $state(0);

	const PLATES = ['bg-panel', 'bg-surface', 'bg-panel', 'bg-surface', 'bg-panel', 'bg-surface'];
</script>

<header class="page-header">
	<h1 class="page-title">Carousel</h1>
	<p class="page-desc text-secondary">
		Scroll-snap media rail composed on Fractalstyler's `.reel` and `.carousel-track` recipes.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Arrows, pips and a live region; index is bindable."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<Carousel.Root bind:index={basicIndex} label="Postcards">
				<div class="row ycenter gap-sm wfull min0">
					<Carousel.Previous />
					<Carousel.Track class="grow">
						{#each [1, 2, 3, 4] as slide (slide)}
							<Carousel.Slide>
								<div
									class={['h-xl', 'row', 'xcenter', 'ycenter', 'modern', 'border', 'weight-500', 'text-lg', PLATES[slide - 1]]}
								>
									Slide {slide}
								</div>
							</Carousel.Slide>
						{/each}
					</Carousel.Track>
					<Carousel.Next />
				</div>
				<Carousel.Pips />
			</Carousel.Root>
			<div class="text-xs text-muted tabular-nums">index: {basicIndex}</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="per-view"
		demos={demos}
		title="Per view"
		description="Three slides share the rail; pips count pages, not slides."
		align="top"
	>
		<Carousel.Root perView={3} label="Gallery">
			<Carousel.Track>
				{#each [1, 2, 3, 4, 5, 6] as slide (slide)}
					<Carousel.Slide label={`Gallery card ${slide}`}>
						<div class={['h-lg', 'row', 'xcenter', 'ycenter', 'modern', 'border', 'weight-500', PLATES[slide - 1]]}>
							{slide}
						</div>
					</Carousel.Slide>
				{/each}
			</Carousel.Track>
			<div class="row xcenter pad-sm">
				<Carousel.Pips />
			</div>
		</Carousel.Root>
	</PreviewStage>

	<PreviewStage
		demo="autoplay-loop"
		demos={demos}
		title="Autoplay loop"
		description="Loops every 2.2 s; hovering or focusing the rail pauses it."
		align="top"
	>
		<Carousel.Root bind:index={autoplayIndex} loop autoplay={2200} label="Slideshows">
			<Carousel.Track>
				{#each ['Alpha', 'Beta', 'Gamma'] as name (name)}
					<Carousel.Slide label={name}>
						<div class="h-2xl row xcenter ycenter modern border weight-500 text-xl bg-panel">
							{name}
						</div>
					</Carousel.Slide>
				{/each}
			</Carousel.Track>
			<div class="row xcenter ycenter gap-md pad-sm">
				<Carousel.Previous />
				<Carousel.Pips />
				<Carousel.Next />
			</div>
		</Carousel.Root>
	</PreviewStage>

	<PreviewStage
		demo="still-drag"
		demos={demos}
		title="Still drag"
		description="No controls at all: grab the reel and flick; it settles on the nearest slide."
		align="top"
	>
		<Carousel.Root label="Strip">
			<Carousel.Track gap="gap-sm">
				{#each [['a', 'wmin-sm wmax'], ['b', 'wmin-md wmax'], ['c', 'wmin-sm wmax'], ['d', 'wmin-md wmax'], ['e', 'wmin-sm wmax']] as [name, width] (name)}
					<Carousel.Slide width={width}>
						<div class="h-lg wfull row xcenter ycenter modern border weight-500 bg-surface">
							{width.split(' ')[0]}
						</div>
					</Carousel.Slide>
				{/each}
			</Carousel.Track>
		</Carousel.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
