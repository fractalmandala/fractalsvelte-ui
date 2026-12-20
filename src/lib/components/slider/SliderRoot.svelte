<script lang="ts">
	import { Slider as BitsSlider, type SliderRootProps as BitsSliderRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Orientation, Tone } from '../../tokens.js';
	import { setSliderContext } from './context.js';
	import SliderRange from './SliderRange.svelte';
	import SliderThumb from './SliderThumb.svelte';

	type SingleRootProps = Extract<BitsSliderRootProps, { type: 'single' }>;
	type MultipleRootProps = Extract<BitsSliderRootProps, { type: 'multiple' }>;

	export type SliderRootProps = (Omit<SingleRootProps, 'class'> | Omit<MultipleRootProps, 'class'>) & {
		tone?: Tone;
		class?: ClassValue;
	};

	let {
		value = $bindable(),
		orientation = 'horizontal',
		tone,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: SliderRootProps = $props();

	setSliderContext({
		tone: () => tone,
		orientation: () => orientation
	});

	const rootClass = $derived([
		orientation === 'vertical'
			? 'relative box xcenter hfull select-none touch-none'
			: 'relative row ycenter wfull h-lg select-none touch-none',
		className
	]);
</script>

{#snippet defaultContent(thumbItems: { index: number }[])}
	<span
		data-slot="slider-track"
		class={orientation === 'vertical'
			? 'relative hfull px-xs round bg-panel border-subtle overflow-hidden'
			: 'relative wfull h-xs round bg-panel border-subtle overflow-hidden'}
	>
		<SliderRange />
	</span>
	{#each thumbItems as thumb (thumb.index)}
		<SliderThumb index={thumb.index} />
	{/each}
{/snippet}

{#if restProps.type === 'single'}
	<BitsSlider.Root
		{...(restProps as Omit<SingleRootProps, 'class' | 'value'>)}
		type="single"
		bind:value={
			() => (typeof value === 'number' ? value : (restProps.min ?? 0)),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="slider"
		class={rootClass}
		{child}
	>
		{#snippet children(snippetProps)}
			{#if customChildren}
				{@render customChildren(snippetProps)}
			{:else}
				{@render defaultContent(snippetProps.thumbItems)}
			{/if}
		{/snippet}
	</BitsSlider.Root>
{:else}
	<BitsSlider.Root
		{...(restProps as Omit<MultipleRootProps, 'class' | 'value'>)}
		type="multiple"
		bind:value={
			() => (Array.isArray(value) ? value : [restProps.min ?? 0]),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="slider"
		class={rootClass}
		{child}
	>
		{#snippet children(snippetProps)}
			{#if customChildren}
				{@render customChildren(snippetProps)}
			{:else}
				{@render defaultContent(snippetProps.thumbItems)}
			{/if}
		{/snippet}
	</BitsSlider.Root>
{/if}
