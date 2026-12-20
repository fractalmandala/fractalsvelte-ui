<script lang="ts">
	import {
		ToggleGroup as BitsToggleGroup,
		type MultipleToggleGroupRootProps as BitsMultipleToggleGroupRootProps,
		type SingleToggleGroupRootProps as BitsSingleToggleGroupRootProps,
		type ToggleGroupRootProps as BitsToggleGroupRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export type ToggleGroupRootProps = (
		| Omit<BitsSingleToggleGroupRootProps, 'class'>
		| Omit<BitsMultipleToggleGroupRootProps, 'class'>
	) & {
		gap?: Gap;
		class?: ClassValue;
	};

	let {
		value = $bindable(),
		orientation = 'horizontal',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToggleGroupRootProps = $props();
</script>

{#if restProps.type === 'single'}
	<BitsToggleGroup.Root
		{...(restProps as Omit<BitsSingleToggleGroupRootProps, 'class' | 'value'>)}
		type="single"
		bind:value={
			() => (typeof value === 'string' ? value : ''),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="toggle-group"
		class={[orientation === 'vertical' ? 'box' : 'row wrap', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsToggleGroup.Root>
{:else}
	<BitsToggleGroup.Root
		{...(restProps as Omit<BitsMultipleToggleGroupRootProps, 'class' | 'value'>)}
		type="multiple"
		bind:value={
			() => (Array.isArray(value) ? value : []),
			(next) => {
				value = next;
			}
		}
		{orientation}
		bind:ref
		data-slot="toggle-group"
		class={[orientation === 'vertical' ? 'box' : 'row wrap', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsToggleGroup.Root>
{/if}
