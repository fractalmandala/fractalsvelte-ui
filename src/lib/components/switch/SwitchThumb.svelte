<script lang="ts">
	import { Switch as BitsSwitch, type SwitchThumbProps as BitsSwitchThumbProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SwitchThumbProps extends Omit<BitsSwitchThumbProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SwitchThumbProps = $props();
</script>

<BitsSwitch.Thumb
	bind:ref
	data-slot="switch-thumb"
	class={['block h-sm square round bg-white shad-xs shrink-0 pointer-none', className]}
	{...restProps}
	{child}
	{children}
/>
