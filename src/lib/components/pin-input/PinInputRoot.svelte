<script lang="ts">
	import {
		PinInput as BitsPinInput,
		type PinInputRootProps as BitsPinInputRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Gap, Size } from '../../tokens.js';
	import { setPinInputContext } from './context.js';
	import PinInputCell from './PinInputCell.svelte';

	export interface PinInputRootProps
		extends Omit<BitsPinInputRootProps, 'class' | 'children' | 'maxlength' | 'size'> {
		maxlength?: number;
		size?: Size;
		shape?: ControlShape;
		gap?: Gap;
		class?: ClassValue;
		children?: BitsPinInputRootProps['children'];
	}

	let {
		value = $bindable(''),
		maxlength = 6,
		size = 'h-xl',
		shape = 'modern',
		gap = 'gap-sm',
		disabled = false,
		inputmode = 'numeric',
		pattern,
		textalign = 'center',
		onValueChange,
		onComplete,
		pasteTransformer,
		ref = $bindable(null),
		inputRef = $bindable(null),
		class: className,
		children: customChildren,
		...restProps
	}: PinInputRootProps = $props();

	setPinInputContext({
		size: () => size,
		shape: () => shape
	});
</script>

<BitsPinInput.Root
	bind:value
	{maxlength}
	{disabled}
	{inputmode}
	{pattern}
	{textalign}
	{onValueChange}
	{onComplete}
	{pasteTransformer}
	bind:ref
	bind:inputRef
	data-slot="pin-input"
	class={['relative row ycenter wmax', gap, className]}
	{...restProps}
>
	{#snippet children(snippetProps)}
		{#if customChildren}
			{@render customChildren(snippetProps)}
		{:else}
			{#each snippetProps.cells as cell, idx (idx)}
				<PinInputCell {cell} />
			{/each}
		{/if}
	{/snippet}
</BitsPinInput.Root>
