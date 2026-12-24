<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { counterChars, type AnimatedCounterEnterMode } from './animated-counter-tokens.js';
	import { useAnimatedCounterContext } from './context.js';

	export interface AnimatedCounterDigitsProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		text?: string;
		enter?: AnimatedCounterEnterMode;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		text,
		enter,
		ref = $bindable(null),
		class: className,
		...restProps
	}: AnimatedCounterDigitsProps = $props();

	const counter = useAnimatedCounterContext();

	let mounted = $state(false);

	const shownText = $derived(text === undefined ? counter.displayedText() : text);
	const chars = $derived(counterChars(shownText));
	const mode = $derived(enter ?? counter.enterMode());
	const live = $derived(mounted && counter.armed());

	$effect(() => {
		const frame = requestAnimationFrame(() => {
			mounted = true;
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

<span
	bind:this={ref}
	data-slot="animated-counter-digits"
	data-enter={mode}
	class={['row', 'ycenter', 'wrap', className]}
	{@attach cssVars(() => ({ '--stagger': `${counter.stagger()}ms` }))}
	{...restProps}
>{#each chars as char, index (index)}
	<span
		class={[
			'inline-block',
			'wmin0',
			mode === 'reveal' && 'reveal',
			mode === 'reveal' && live && 'in'
		]}
		{@attach cssVars(() => ({ '--i': String(index) }))}
	>{char}</span>
{/each}</span>
