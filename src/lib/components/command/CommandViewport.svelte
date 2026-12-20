<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandViewportProps as BitsCommandViewportProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandViewportProps extends Omit<BitsCommandViewportProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandViewportProps = $props();
</script>

<BitsCommand.Viewport
	bind:ref
	data-slot="command-viewport"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Viewport>
