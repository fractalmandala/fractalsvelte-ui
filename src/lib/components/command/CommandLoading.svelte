<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandLoadingProps as BitsCommandLoadingProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandLoadingProps extends Omit<BitsCommandLoadingProps, 'class'> {
		class?: ClassValue;
	}

	let {
		progress,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandLoadingProps = $props();
</script>

<BitsCommand.Loading
	{progress}
	bind:ref
	data-slot="command-loading"
	class={['pad-md ta-c text-sm text-muted', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Loading>
