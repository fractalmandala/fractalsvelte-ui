<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandEmptyProps as BitsCommandEmptyProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandEmptyProps extends Omit<BitsCommandEmptyProps, 'class'> {
		class?: ClassValue;
	}

	let {
		forceMount = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandEmptyProps = $props();
</script>

<BitsCommand.Empty
	{forceMount}
	bind:ref
	data-slot="command-empty"
	class={['pad-lg ta-c text-sm text-muted', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Empty>
