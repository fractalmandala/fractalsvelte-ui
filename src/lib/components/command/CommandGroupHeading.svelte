<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandGroupHeadingProps as BitsCommandGroupHeadingProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandGroupHeadingProps
		extends Omit<BitsCommandGroupHeadingProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandGroupHeadingProps = $props();
</script>

<BitsCommand.GroupHeading
	bind:ref
	data-slot="command-group-heading"
	class={['px-sm py-xs text-xs weight-600 text-muted select-none', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.GroupHeading>
