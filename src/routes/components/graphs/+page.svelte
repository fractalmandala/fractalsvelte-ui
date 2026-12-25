<script lang="ts">
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';
	import type {
		GraphsBulletDatum,
		GraphsDatum,
		GraphsGaugeDatum,
		GraphsLegendItem,
		GraphsStackRow
	} from '@fractaldesign/fractalsvelte-ui/graphs';
	import api from '../../../lib/components/graphs/api.md?raw';
	import comments from '../../../lib/components/graphs/comments.md?raw';
	import demos from '../../../lib/components/graphs/demos.md?raw';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';

	const REVENUE: GraphsDatum[] = [
		{ label: 'Q1', value: 42 },
		{ label: 'Q2', value: 58, tone: 'info' },
		{ label: 'Q3', value: 31 },
		{ label: 'Q4', value: 76, tone: 'success' },
		{ label: 'Q5', value: 64 },
		{ label: 'Q6', value: 88, tone: 'warning' }
	];

	const LATENCY: GraphsDatum[] = [
		{ label: 'fra', value: 84, tone: 'success' },
		{ label: 'iad', value: 132, tone: 'info' },
		{ label: 'sin', value: 241, tone: 'warning' },
		{ label: 'gru', value: 372, tone: 'danger' }
	];

	const BUNDLE: GraphsStackRow[] = [
		{
			label: 'marketing',
			segments: [
				{ label: 'js', value: 48 },
				{ label: 'css', value: 22 },
				{ label: 'images', value: 30 }
			]
		},
		{
			label: 'docs',
			segments: [
				{ label: 'js', value: 28 },
				{ label: 'css', value: 18 },
				{ label: 'images', value: 54 }
			]
		},
		{
			label: 'app',
			segments: [
				{ label: 'js', value: 71 },
				{ label: 'css', value: 9 },
				{ label: 'images', value: 20 }
			]
		}
	];

	const BUNDLE_LEGEND: GraphsLegendItem[] = [
		{ label: 'js', tone: 'info' },
		{ label: 'css', tone: 'warning' },
		{ label: 'images', tone: 'success' }
	];

	const SPARKS = [
		{ label: 'signups', value: '1 284', data: [8, 12, 9, 17, 21, 18, 26, 31, 29, 38] },
		{ label: 'churn', value: '2.1 %', data: [44, 41, 43, 36, 33, 35, 28, 24, 22, 19] },
		{ label: 'uptime', value: '99.98 %', data: [99, 100, 99, 100, 100, 99, 100, 100, 100, 100] }
	];

	const CAPACITY: GraphsBulletDatum[] = [
		{
			label: 'storage',
			value: 62,
			target: 70,
			max: 100,
			ranges: [
				{ from: 0, to: 55, tone: 'success' },
				{ from: 55, to: 80, tone: 'warning' },
				{ from: 80, to: 100, tone: 'danger' }
			]
		},
		{
			label: 'egress',
			value: 38,
			target: 50,
			max: 100,
			ranges: [
				{ from: 0, to: 55, tone: 'success' },
				{ from: 55, to: 80, tone: 'warning' },
				{ from: 80, to: 100, tone: 'danger' }
			]
		},
		{
			label: 'workers',
			value: 91,
			target: 85,
			max: 100,
			tone: 'danger',
			ranges: [
				{ from: 0, to: 55, tone: 'success' },
				{ from: 55, to: 80, tone: 'warning' },
				{ from: 80, to: 100, tone: 'danger' }
			]
		}
	];

	const DIALS: GraphsGaugeDatum[] = [
		{ label: 'availability', value: 92, tone: 'success' },
		{ label: 'budget left', value: 58, tone: 'info' },
		{ label: 'error rate', value: 71, tone: 'danger' }
	];

	let revHighlight = $state(-1);
</script>

<header class="page-header">
	<h1 class="page-title">Graphs</h1>
	<p class="page-desc text-secondary">
		Data-visual family on plain elements: column and bar series, per-row stacks, sparklines, bullet
		range bars and conic ring gauges, all scaled through the registered --value fraction channels.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="columns"
		demos={demos}
		title="Column Series"
		description="Selectable columns in a figure frame with an auto domain, a value axis and a live highlight readout."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Graphs.Root title="Revenue by quarter" caption="k EUR" bind:highlight={revHighlight}>
				<Graphs.Bars data={REVENUE} selectable showValues />
				<Graphs.Axis ticks={4} />
			</Graphs.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>highlighted datum:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{revHighlight >= 0 ? `${REVENUE[revHighlight]?.label} · ${REVENUE[revHighlight]?.value}` : 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="bars"
		demos={demos}
		title="Horizontal Bars"
		description="The same Bars part flipped by the root orientation: one row per region, bars grow from the label and carry the measured value."
		align="top"
	>
		<Graphs.Root orientation="horizontal" title="p95 latency by region" caption="ms" height="h-md" gap="gap-md">
			<Graphs.Bars data={LATENCY} showValues barHeight="h-sm" gap="gap-xs" />
		</Graphs.Root>
	</PreviewStage>

	<PreviewStage
		demo="stacked"
		demos={demos}
		title="Stacked Rows"
		description="Parts-of-a-whole rows normalized per row, tone-cycled segments, one accented segment and a shared legend."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Graphs.Root title="Bundle composition" caption="KB">
				<Graphs.Stacked rows={BUNDLE} accent="css" showTotals barHeight="h-bs" />
			</Graphs.Root>
			<Graphs.Legend items={BUNDLE_LEGEND} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sparkline"
		demos={demos}
		title="Sparkline Cards"
		description="Three self-normalizing sparks; the tick ridge fuses into a slope and the footer prints the latest value with a first-to-last delta."
		align="top"
	>
		<div class="row wrap gap-lg wfull xleft">
			{#each SPARKS as card (card.label)}
				<div class="box gap-sm grow min0 border-subtle modern pad-sm">
					<span class="text-xs text-muted tt-u weight-500">{card.label}</span>
					<Graphs.Spark data={card.data} tone="info" height="h-md" showTrend />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="bullet"
		demos={demos}
		title="Bullet Ranges"
		description="Qualitative zones painted as dim bands, the value solid over them, and the monthly target as a thumb marker."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Graphs.Root title="Capacity vs target" caption="%" orientation="horizontal">
				<Graphs.Bullet data={CAPACITY} />
			</Graphs.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="gauges"
		demos={demos}
		title="Ring Gauges And Dials"
		description="Full-turn rings per SLO plus one 270-degree dial starting at 135 degrees, each sized through --size and tinted through tone."
		align="top"
	>
		<div class="box gap-lg wfull">
			<Graphs.Gauge data={DIALS} size="md" />
			<Graphs.Gauge
				data={[{ label: 'slo budget', value: 62.5, max: 100, start: 135, sweep: 270, tone: 'warning' }]}
				size="lg"
				gap="gap-md"
			/>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
