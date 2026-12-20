<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luSearch } from '@fractaldesign/icons/lucide';
	import {
		Command as BitsCommand,
		type CommandInputProps as BitsCommandInputProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandInputProps extends Omit<BitsCommandInputProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		autofocus = false,
		ref = $bindable(null),
		class: className,
		child,
		...restProps
	}: CommandInputProps = $props();
</script>

{#if child}
	<BitsCommand.Input bind:value {autofocus} bind:ref {...restProps} {child} />
{:else}
	<div data-slot="command-input-wrapper" class="row ycenter gap-sm px-md bb-sub">
		<Icon icon={luSearch} size={15} class="text-muted shrink-0" />
		<BitsCommand.Input
			bind:value
			{autofocus}
			bind:ref
			data-slot="command-input"
			class={['wfull h-lg bg-none border-none text-sm text-primary focus-none', className]}
			{...restProps}
		/>
	</div>
{/if}
