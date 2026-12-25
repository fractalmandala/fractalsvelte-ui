<script lang="ts">
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/slider/api.md?raw';
	import comments from '../../../lib/components/slider/comments.md?raw';
	import demos from '../../../lib/components/slider/demos.md?raw';

	let singleValue = $state(42);
	let rangeValues = $state<number[]>([25, 75]);
	let stepValue = $state(50);
	let horizontalVal = $state(60);
	let verticalVal = $state(65);
</script>

<header class="page-header">
	<h1 class="page-title">Slider</h1>
	<p class="page-desc text-secondary">
		Accessible single and range value slider with stepped ticks, floating labels, and keyboard
		support.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="single"
		demos={demos}
		title="Single Value"
		description="Draggable single-thumb slider with arrow-key stepping and live readout."
		align="top"
	>
		<div class="box gap-md wfull width-md">
			<div class="row xbetween ycenter text-sm">
				<span class="text-primary weight-500">Volume</span>
				<span class="font-mono text-xs tabular-nums text-secondary">{singleValue}%</span>
			</div>
			<Slider.Root type="single" bind:value={singleValue} min={0} max={100} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="range"
		demos={demos}
		title="Range Selection"
		description="Multiple-thumb slider controlling minimum and maximum bounds together."
		align="top"
	>
		<div class="box gap-md wfull width-md">
			<div class="row xbetween ycenter text-sm">
				<span class="text-primary weight-500">Price filter</span>
				<span class="font-mono text-xs tabular-nums text-secondary">
					${rangeValues[0]} – ${rangeValues[1]}
				</span>
			</div>
			<Slider.Root type="multiple" bind:value={rangeValues} min={0} max={100} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="steps-and-ticks"
		demos={demos}
		title="Steps, Ticks & Labels"
		description="Custom child parts adding snap ticks, tick labels, and a live thumb readout."
		align="top"
	>
		<div class="box gap-md wfull width-md py-bs">
			<Slider.Root
				type="single"
				bind:value={stepValue}
				step={[0, 25, 50, 75, 100]}
				thumbPositioning="exact"
			>
				{#snippet children({ thumbItems, tickItems })}
					<span
						data-slot="slider-track"
						class="relative wfull h-xs round bg-panel border-subtle overflow-hidden"
					>
						<Slider.Range />
					</span>
					{#each tickItems as tick (tick.index)}
						<Slider.Tick index={tick.index} />
						<Slider.TickLabel index={tick.index} position="bottom">{tick.value}</Slider.TickLabel>
					{/each}
					{#each thumbItems as thumb (thumb.index)}
						<Slider.Thumb index={thumb.index} />
						<Slider.ThumbLabel index={thumb.index} position="top">{stepValue}</Slider.ThumbLabel>
					{/each}
				{/snippet}
			</Slider.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Horizontal and vertical sliders shown simultaneously."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl wfull">
			<div class="box gap-sm width-sm">
				<div class="row xbetween text-xs text-secondary font-mono">
					<span>Horizontal</span>
					<span>{horizontalVal}</span>
				</div>
				<Slider.Root type="single" bind:value={horizontalVal} orientation="horizontal" />
			</div>

			<div class="box gap-sm xcenter width-xs">
				<span class="text-xs text-secondary font-mono">Vertical ({verticalVal})</span>
				<div class="relative width-xs square row xcenter">
					<div class="cover row xcenter py-sm">
						<Slider.Root type="single" bind:value={verticalVal} orientation="vertical" />
					</div>
				</div>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="All five status tones applied to the filled range bar."
		align="top"
	>
		<div class="box gap-md wfull width-md">
			{#each TONES as tone (tone)}
				<div class="box gap-sm">
					<span class="text-xs font-mono text-secondary">{tone}</span>
					<Slider.Root type="single" value={68} {tone} />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Enabled slider compared with a locked disabled slider."
		align="top"
	>
		<div class="box gap-md wfull width-md">
			<div class="box gap-sm">
				<span class="text-xs text-secondary">Enabled</span>
				<Slider.Root type="single" value={55} />
			</div>
			<div class="box gap-sm">
				<span class="text-xs text-muted">Disabled</span>
				<Slider.Root type="single" value={55} disabled />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
