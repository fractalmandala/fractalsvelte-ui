<script lang="ts">
	import {
		Toolbar as BitsToolbar,
		type MultipleToggleGroupRootProps as BitsMultipleToggleGroupRootProps,
		type SingleToggleGroupRootProps as BitsSingleToggleGroupRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	type SingleToolbarGroupProps = Omit<
		BitsSingleToggleGroupRootProps,
		'orientation' | 'loop' | 'rovingFocus' | 'class'
	>;
	type MultipleToolbarGroupProps = Omit<
		BitsMultipleToggleGroupRootProps,
		'orientation' | 'loop' | 'rovingFocus' | 'class'
	>;

	export type ToolbarGroupProps = (SingleToolbarGroupProps | MultipleToolbarGroupProps) & {
		gap?: Gap;
		class?: ClassValue;
	};

	let {
		value = $bindable(),
		gap = 'gap-sm',
		disabled = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToolbarGroupProps = $props();
</script>

{#if restProps.type === 'single'}
	<BitsToolbar.Group
		{...(restProps as Omit<SingleToolbarGroupProps, 'value'>)}
		type="single"
		bind:value={
			() => (typeof value === 'string' ? value : ''),
			(next) => {
				value = next;
			}
		}
		{disabled}
		bind:ref
		data-slot="toolbar-group"
		class={['row ycenter wrap', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsToolbar.Group>
{:else}
	<BitsToolbar.Group
		{...(restProps as Omit<MultipleToolbarGroupProps, 'value'>)}
		type="multiple"
		bind:value={
			() => (Array.isArray(value) ? value : []),
			(next) => {
				value = next;
			}
		}
		{disabled}
		bind:ref
		data-slot="toolbar-group"
		class={['row ycenter wrap', gap, className]}
		{child}
	>
		{@render children?.()}
	</BitsToolbar.Group>
{/if}
