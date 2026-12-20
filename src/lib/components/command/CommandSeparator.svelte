<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandSeparatorProps as BitsCommandSeparatorProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandSeparatorProps extends Omit<BitsCommandSeparatorProps, 'class'> {
		class?: ClassValue;
	}

	let {
		forceMount = false,
		ref = $bindable(null),
		class: className,
		child,
		...restProps
	}: CommandSeparatorProps = $props();
</script>

<BitsCommand.Separator
	{forceMount}
	bind:ref
	data-slot="command-separator"
	class={['wfull bt-sub my-xs', className]}
	{...restProps}
	{child}
/>
