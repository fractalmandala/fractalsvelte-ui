<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useFaderContext } from './context.js';
	import type { FaderChannelSize } from './fader-tokens.js';

	export interface FaderTrackProps {
		channel?: FaderChannelSize;
		ref?: HTMLElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		channel,
		ref = $bindable(null),
		children,
		class: className
	}: FaderTrackProps = $props();

	const ctx = useFaderContext();
	const vertical = $derived(ctx.orientation() === 'vertical');
	const thickness = $derived(channel ?? ctx.channelSize());

	$effect(() => {
		ctx.registerChannel(ref);
		return () => ctx.registerChannel(null);
	});

	const trackClass = $derived([
		'track',
		vertical ? 'track-v' : 'track-min',
		vertical ? 'vertical' : '',
		thickness,
		ctx.disabled() ? 'dim pointer-none' : 'pointer',
		className
	]);
</script>

<span
	bind:this={ref}
	data-slot="fader-track"
	data-orientation={ctx.orientation()}
	class={trackClass}
>
	{@render children?.()}
</span>
