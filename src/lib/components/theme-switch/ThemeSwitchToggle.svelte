<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useThemeSwitchContext } from './context.js';
	import {
		MODE_HINTS,
		MODE_ICONS,
		MODE_LABELS,
		stepMode,
		type ThemeMode
	} from './theme-switch-tokens.js';

	export interface ThemeSwitchToggleProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'onclick'>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		label?: string;
		ariaLabel?: string;
		step?: number;
		iconSize?: number;
		ref?: HTMLButtonElement | null;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		class?: ClassValue;
		children?: Snippet<[ThemeMode]>;
	}

	let {
		variant = 'outline',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = true,
		label,
		ariaLabel,
		step = 1,
		iconSize = 15,
		disabled = false,
		type = 'button',
		ref = $bindable(null),
		onclick,
		class: className,
		children,
		...restProps
	}: ThemeSwitchToggleProps = $props();

	const themeSwitch = useThemeSwitchContext();

	const current = $derived(themeSwitch.mode());
	const next = $derived(stepMode(themeSwitch.order(), current, step));
	const blocked = $derived(disabled || themeSwitch.disabled());
	const name = $derived(
		ariaLabel ?? `Switch theme from ${MODE_LABELS[current]} to ${MODE_LABELS[next]}`
	);
	const text = $derived(label ?? MODE_LABELS[current]);

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		if (blocked) {
			event.preventDefault();
			return;
		}
		themeSwitch.cycle(step);
	}
</script>

<button
	bind:this={ref}
	{type}
	{disabled}
	aria-disabled={blocked ? 'true' : undefined}
	aria-label={name}
	title={MODE_HINTS[current]}
	data-slot="theme-switch-toggle"
	data-mode={current}
	class={classes}
	{...attrs}
	{...restProps}
	onclick={handleClick}
>
	{#if children}
		{@render children(current)}
	{:else}
		<Icon icon={MODE_ICONS[current]} size={iconSize} />
		{#if !iconOnly}
			<span>{text}</span>
		{/if}
	{/if}
</button>
