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

	export interface ThemeSwitchOptionProps
		extends Omit<
				HTMLButtonAttributes,
				'class' | 'children' | 'onclick' | 'value' | 'tabindex' | 'aria-checked'
			>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		value: ThemeMode;
		label?: string;
		ariaLabel?: string;
		iconSize?: number;
		ref?: HTMLButtonElement | null;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		class?: ClassValue;
		children?: Snippet<[boolean]>;
	}

	let {
		value,
		label,
		ariaLabel,
		variant = 'ghost',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		iconSize = 14,
		disabled = false,
		type = 'button',
		ref = $bindable(null),
		onclick,
		class: className,
		children,
		...restProps
	}: ThemeSwitchOptionProps = $props();

	const themeSwitch = useThemeSwitchContext();

	const active = $derived(themeSwitch.mode() === value);
	const blocked = $derived(disabled || themeSwitch.disabled());
	const name = $derived(ariaLabel ?? `${MODE_LABELS[value]} theme`);

	const classes = $derived(
		buildButtonClasses({ iconOnly, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function select() {
		if (blocked) return;
		themeSwitch.setMode(value);
		themeSwitch.focusOption(value);
	}

	function move(step: number) {
		const order = themeSwitch.order();
		const next = stepMode(order, value, step);
		themeSwitch.setMode(next);
		themeSwitch.focusOption(next);
	}

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		select();
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			event.preventDefault();
			move(1);
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			event.preventDefault();
			move(-1);
		} else if (event.key === 'Home') {
			event.preventDefault();
			const order = themeSwitch.order();
			const first = order[0];
			if (first) {
				themeSwitch.setMode(first);
				themeSwitch.focusOption(first);
			}
		} else if (event.key === 'End') {
			event.preventDefault();
			const order = themeSwitch.order();
			const last = order[order.length - 1];
			if (last) {
				themeSwitch.setMode(last);
				themeSwitch.focusOption(last);
			}
		}
	}

	function register(node: HTMLButtonElement) {
		return themeSwitch.registerOption(value, node);
	}
</script>

<button
	bind:this={ref}
	{type}
	{disabled}
	role="radio"
	aria-checked={active}
	aria-label={name}
	aria-disabled={blocked ? 'true' : undefined}
	title={MODE_HINTS[value]}
	tabindex={active ? 0 : -1}
	data-slot="theme-switch-option"
	data-mode={value}
	data-state={active ? 'on' : 'off'}
	class={[classes, active && 'selected']}
	{...attrs}
	{...restProps}
	onclick={handleClick}
	onkeydown={handleKeydown}
	{@attach register}
>
	{#if children}
		{@render children(active)}
	{:else}
		<Icon icon={MODE_ICONS[value]} size={iconSize} />
		{#if !iconOnly}
			<span>{label ?? MODE_LABELS[value]}</span>
		{/if}
	{/if}
</button>
