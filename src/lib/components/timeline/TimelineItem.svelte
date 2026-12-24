<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import {
		setTimelineItemContext,
		useTimelineContext,
		type TimelineItemState
	} from './context.js';
	import TimelineDate from './TimelineDate.svelte';
	import TimelineDescription from './TimelineDescription.svelte';
	import TimelineTitle from './TimelineTitle.svelte';
	import {
		defaultTimelineTone,
		TIMELINE_DOT_SIZES,
		TIMELINE_NUMBER_SIZES,
		TIMELINE_SPACING_BLOCK,
		timelineConnectorClasses,
		type TimelineTone
	} from './timeline-tokens.js';

	export interface TimelineItemProps
		extends Omit<
			HTMLAttributes<HTMLLIElement>,
			'class' | 'children' | 'value' | 'oninput' | 'onchange'
		> {
		date?: string;
		datetime?: string;
		title?: string;
		description?: string;
		tone?: TimelineTone;
		current?: boolean;
		marker?: Snippet<[TimelineItemState]>;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[TimelineItemState]>;
	}

	let {
		date,
		datetime,
		title,
		description,
		tone = defaultTimelineTone,
		current = false,
		marker,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineItemProps = $props();

	const uid = $props.id();
	const timeline = useTimelineContext();

	const orientation = $derived(timeline.orientation());
	const dense = $derived(timeline.dense());
	const spacing = $derived(timeline.spacing());
	const textSize = $derived(timeline.textSize());
	const markerStyle = $derived(timeline.marker());
	const index = $derived(timeline.indexOf(uid));
	const total = $derived(timeline.total());
	const connector = $derived(timelineConnectorClasses(timeline.line(), orientation));
	const showConnector = $derived(connector.length > 0 && (total === 0 || index < total - 1));

	const state = $derived<TimelineItemState>({
		index,
		total,
		current,
		ordinal: String(index + 1)
	});

	const bead = $derived.by(() => {
		if (markerStyle === 'number') {
			return [
				'row xcenter ycenter square shrink-0 round weight-500 text-xs tabular-nums',
				dense ? TIMELINE_NUMBER_SIZES.dense : TIMELINE_NUMBER_SIZES.regular,
				current ? 'glow' : ''
			];
		}
		return [
			'row xcenter ycenter square shrink-0 round',
			dense ? TIMELINE_DOT_SIZES.dense : TIMELINE_DOT_SIZES.regular,
			current ? 'glow' : '',
			current && tone === 'neutral' ? 'bg-theme' : TONE_BG_CLASS[tone]
		];
	});

	$effect(() => {
		const unregister = timeline.register(uid);
		return unregister;
	});

	setTimelineItemContext({
		index: () => index,
		total: () => total,
		current: () => current,
		tone: () => tone,
		date: () => date ?? '',
		datetime: () => datetime ?? ''
	});
</script>

<li
	bind:this={ref}
	data-slot="timeline-item"
	data-orientation={orientation}
	data-current={current || undefined}
	class={[orientation === 'horizontal' ? 'box' : 'row', 'min0', className]}
	{...restProps}
>
	<span
		class={[
			orientation === 'horizontal' ? 'row ycenter' : 'box xcenter',
			'shrink-0 gap-xs',
			orientation === 'horizontal' ? 'wfull' : ''
		]}
		aria-hidden="true"
	>
		{#if marker}
			{@render marker(state)}
		{:else if markerStyle !== 'none'}
			<span class={bead} data-tone={markerStyle === 'number' ? tone : undefined}>
				{markerStyle === 'number' ? state.ordinal : ''}
			</span>
		{/if}
		{#if showConnector}
			<span class={connector}></span>
		{/if}
	</span>

	<div
		class={[
			'box min0 gap-xs',
			orientation === 'vertical' ? 'grow' : '',
			orientation === 'vertical' ? TIMELINE_SPACING_BLOCK[spacing] : '',
			textSize
		]}
	>
		{#if date}
			<TimelineDate text={date} {datetime} />
		{/if}
		{#if title}
			<TimelineTitle text={title} />
		{/if}
		{#if description}
			<TimelineDescription text={description} />
		{/if}
		{@render children?.(state)}
	</div>
</li>
