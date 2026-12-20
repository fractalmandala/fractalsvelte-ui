<script lang="ts">
	import {
		PinInput as BitsPinInput,
		type PinInputCellProps as BitsPinInputCellProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { getPinInputContext } from './context.js';

	export interface PinInputCellProps extends Omit<BitsPinInputCellProps, 'class'> {
		class?: ClassValue;
	}

	let {
		cell,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: PinInputCellProps = $props();

	const ctx = getPinInputContext();
	const size = $derived(ctx?.size() ?? 'h-xl');
	const shape = $derived(ctx?.shape() ?? 'modern');
</script>

<BitsPinInput.Cell
	{cell}
	bind:ref
	data-slot="pin-input-cell"
	data-shape={shape}
	data-active={cell.isActive ? '' : undefined}
	class={[
		'relative row xcenter ycenter shrink-0 square font-mono weight-600 select-none text-primary',
		cell.isActive ? 'border-strong bg-surface' : 'border bg-input',
		size,
		className
	]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else if cell.char}
		{cell.char}
	{:else if cell.hasFakeCaret}
		<span class="anim-blink text-theme" aria-hidden="true">|</span>
	{/if}
</BitsPinInput.Cell>
