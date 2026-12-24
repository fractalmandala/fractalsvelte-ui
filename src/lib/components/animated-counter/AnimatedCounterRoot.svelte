<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { TextColor, TextSize } from '../../tokens.js';
	import {
		ANIMATED_COUNTER_DEFAULT_DURATION,
		ANIMATED_COUNTER_DEFAULT_STAGGER,
		ANIMATED_COUNTER_TOLERANCE,
		clampDecimals,
		clampFraction,
		counterAlignClass,
		counterEase,
		counterNow,
		formatCounterValue,
		prefersReducedMotion,
		resolveCounterTrend,
		type AnimatedCounterAlign,
		type AnimatedCounterDirection,
		type AnimatedCounterEase,
		type AnimatedCounterEnterMode,
		type AnimatedCounterFormat,
		type AnimatedCounterMotionMode,
		type AnimatedCounterTrend
	} from './animated-counter-tokens.js';
	import AnimatedCounterValue from './AnimatedCounterValue.svelte';
	import { setAnimatedCounterContext } from './context.js';

	export interface AnimatedCounterState {
		displayedText: string;
		settledText: string;
		trend: AnimatedCounterTrend;
		delta: number;
		running: boolean;
		armed: boolean;
	}

	export interface AnimatedCounterRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		value: number;
		from?: number;
		duration?: number;
		ease?: AnimatedCounterEase;
		direction?: AnimatedCounterDirection;
		decimals?: number;
		format?: AnimatedCounterFormat;
		separator?: string;
		currency?: string;
		showSign?: boolean;
		suffix?: string;
		label?: string;
		align?: AnimatedCounterAlign;
		countOnEnter?: boolean;
		threshold?: number;
		once?: boolean;
		reducedMotion?: AnimatedCounterMotionMode;
		enter?: AnimatedCounterEnterMode;
		stagger?: number;
		textSize?: TextSize;
		textColor?: TextColor;
		onStart?: (value: number) => void;
		onUpdate?: (displayed: number) => void;
		onDone?: (value: number) => void;
		onTrendChange?: (trend: AnimatedCounterTrend, delta: number) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet<[AnimatedCounterState]>;
	}

	let {
		value,
		from = 0,
		duration = ANIMATED_COUNTER_DEFAULT_DURATION,
		ease = 'easeOut',
		direction = 'auto',
		decimals = 0,
		format = 'grouped',
		separator = ',',
		currency = '$',
		showSign = false,
		suffix = '',
		label,
		align = 'start',
		countOnEnter = false,
		threshold = 0.35,
		once = true,
		reducedMotion = 'snap',
		enter = 'reveal',
		stagger = ANIMATED_COUNTER_DEFAULT_STAGGER,
		textSize = 'text-2xl',
		textColor = 'text-primary',
		onStart,
		onUpdate,
		onDone,
		onTrendChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AnimatedCounterRootProps = $props();

	let frameValue = $state(0);
	let animating = $state(false);
	let visible = $state(false);
	let trendState = $state<AnimatedCounterTrend>('none');
	let deltaState = $state(0);

	let shown = 0;
	let lastGoal = 0;
	let cross = 0;
	let goalValue = 0;
	let originTime = 0;
	let frame = 0;
	let primed = false;

	const target = $derived(value);
	const armed = $derived(!countOnEnter || visible);
	const running = $derived(animating);
	const displayed = $derived(animating ? frameValue : armed ? value : from);
	const options = $derived({
		format,
		decimals: clampDecimals(decimals),
		separator,
		currency,
		showSign
	});
	const displayedText = $derived(textOf(displayed));
	const settledText = $derived(textOf(value));
	const alignClass = $derived(counterAlignClass(align));

	function textOf(raw: number) {
		return `${formatCounterValue(raw, options)}${suffix}`;
	}

	function counterState(): AnimatedCounterState {
		return {
			displayedText,
			settledText,
			trend: trendState,
			delta: deltaState,
			running,
			armed
		};
	}

	function prime() {
		if (primed) return;
		primed = true;
		shown = from;
		lastGoal = from;
		cross = from;
		goalValue = from;
	}

	function paint(next: number) {
		shown = next;
		frameValue = next;
	}

	function stopFrame() {
		if (frame) cancelAnimationFrame(frame);
		frame = 0;
	}

	function step(now: number) {
		const span = duration > 0 ? duration : ANIMATED_COUNTER_DEFAULT_DURATION;
		const progress = clampFraction((now - originTime) / span);
		if (progress >= 1) {
			frame = 0;
			paint(goalValue);
			animating = false;
			onUpdate?.(goalValue);
			onDone?.(goalValue);
			return;
		}
		paint(cross + (goalValue - cross) * counterEase(ease, progress));
		onUpdate?.(shown);
		frame = requestAnimationFrame(step);
	}

	$effect(() => {
		if (!countOnEnter) return;
		const node = ref;
		if (!node || typeof IntersectionObserver === 'undefined') {
			visible = true;
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						visible = true;
						if (once) io.disconnect();
					} else if (!once) {
						visible = false;
					}
				}
			},
			{ threshold: clampFraction(threshold) }
		);
		io.observe(node);
		return () => io.disconnect();
	});

	$effect(() => {
		prime();
		const next = target;
		const isArmed = armed;
		const snap = reducedMotion === 'snap' && prefersReducedMotion();
		if (next !== lastGoal) {
			const trend = resolveCounterTrend(lastGoal, next, direction);
			const delta = next - lastGoal;
			lastGoal = next;
			trendState = trend;
			deltaState = delta;
			onTrendChange?.(trend, delta);
		}
		if (!isArmed) {
			stopFrame();
			animating = false;
			paint(from);
			return;
		}
		if (snap || duration <= 0) {
			stopFrame();
			animating = false;
			paint(next);
			return;
		}
		if (Math.abs(next - shown) <= ANIMATED_COUNTER_TOLERANCE) {
			stopFrame();
			paint(next);
			return;
		}
		cross = shown;
		goalValue = next;
		originTime = counterNow();
		animating = true;
		onStart?.(next);
		frame = requestAnimationFrame(step);
		return () => stopFrame();
	});

	setAnimatedCounterContext({
		displayed: () => displayed,
		displayedText: () => displayedText,
		settledText: () => settledText,
		target: () => target,
		trend: () => trendState,
		delta: () => deltaState,
		running: () => running,
		armed: () => armed,
		formatText: textOf,
		textSize: () => textSize,
		textColor: () => textColor,
		stagger: () => stagger,
		enterMode: () => enter,
		suffix: () => suffix
	});
</script>

<div
	bind:this={ref}
	data-slot="animated-counter"
	data-trend={trendState}
	data-running={running ? 'true' : 'false'}
	class={['box min0 gap-xs', alignClass, className]}
	{@attach cssVars(() => ({ '--stagger': `${stagger}ms` }))}
	{...restProps}
>
	{#if label}
		<span class="text-xs text-secondary weight-500" data-slot="animated-counter-label">
			{label}
		</span>
	{/if}
	{#if children}
		{@render children(counterState())}
	{:else}
		<AnimatedCounterValue />
	{/if}
</div>
