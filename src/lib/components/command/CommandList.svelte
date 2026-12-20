<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandListProps as BitsCommandListProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandListProps extends Omit<BitsCommandListProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandListProps = $props();
</script>

<BitsCommand.List
	bind:ref
	data-slot="command-list"
	class={['scroll-menu', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.List>
