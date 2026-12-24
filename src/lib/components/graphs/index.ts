import GraphsAxis, { type GraphsAxisProps } from './GraphsAxis.svelte';
import GraphsBars, { type GraphsBarsProps } from './GraphsBars.svelte';
import GraphsBullet, { type GraphsBulletProps } from './GraphsBullet.svelte';
import GraphsGauge, { type GraphsGaugeProps } from './GraphsGauge.svelte';
import GraphsLegend, { type GraphsLegendProps } from './GraphsLegend.svelte';
import GraphsRoot, { type GraphsRootProps } from './GraphsRoot.svelte';
import GraphsSpark, { type GraphsSparkProps } from './GraphsSpark.svelte';
import GraphsStacked, { type GraphsStackedProps } from './GraphsStacked.svelte';
import {
	GRAPHS_BAR_HEIGHTS,
	GRAPHS_DOT_CLASS,
	GRAPHS_FULL_TURN,
	GRAPHS_ORIENTATIONS,
	GRAPHS_RING_SIZES,
	GRAPHS_RING_SIZE_VALUE,
	GRAPHS_SERIES_TONES,
	GRAPHS_TONE_CLASS,
	defaultGraphsBarHeight,
	defaultGraphsFormat,
	defaultGraphsRingSize,
	type GraphsBarHeight,
	type GraphsBulletDatum,
	type GraphsBulletRange,
	type GraphsDatum,
	type GraphsGaugeDatum,
	type GraphsLegendItem,
	type GraphsOrientation,
	type GraphsRingSize,
	type GraphsScaleEntry,
	type GraphsSeriesTone,
	type GraphsStackRow,
	type GraphsStackSegment
} from './graphs-tokens.js';

export const Graphs = {
	Root: GraphsRoot,
	Bars: GraphsBars,
	Stacked: GraphsStacked,
	Spark: GraphsSpark,
	Bullet: GraphsBullet,
	Gauge: GraphsGauge,
	Axis: GraphsAxis,
	Legend: GraphsLegend
} as const;

export type {
	GraphsAxisProps,
	GraphsBarsProps,
	GraphsBulletProps,
	GraphsBulletDatum,
	GraphsBulletRange,
	GraphsDatum,
	GraphsGaugeDatum,
	GraphsGaugeProps,
	GraphsBarHeight,
	GraphsLegendItem,
	GraphsLegendProps,
	GraphsOrientation,
	GraphsRingSize,
	GraphsRootProps,
	GraphsScaleEntry,
	GraphsSeriesTone,
	GraphsSparkProps,
	GraphsStackRow,
	GraphsStackSegment,
	GraphsStackedProps
};

export {
	GRAPHS_BAR_HEIGHTS,
	GRAPHS_DOT_CLASS,
	GRAPHS_FULL_TURN,
	GRAPHS_ORIENTATIONS,
	GRAPHS_RING_SIZES,
	GRAPHS_RING_SIZE_VALUE,
	GRAPHS_SERIES_TONES,
	GRAPHS_TONE_CLASS,
	defaultGraphsBarHeight,
	defaultGraphsFormat,
	defaultGraphsRingSize
};
