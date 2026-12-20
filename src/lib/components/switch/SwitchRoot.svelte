<script lang="ts">
	import { Switch as BitsSwitch, type SwitchRootProps as BitsSwitchRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import SwitchThumb from './SwitchThumb.svelte';

	export interface SwitchRootProps extends Omit<BitsSwitchRootProps, 'class'> {
		class?: ClassValue;
	}

	let {
		checked = $bindable(false),
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SwitchRootProps = $props();
</script>

{#if child}
	<BitsSwitch.Root
		bind:ref
		bind:checked
		data-slot="switch"
		data-variant={checked ? 'themed' : 'secondary'}
		{...restProps}
		{child}
		{children}
	/>
{:else}
	<BitsSwitch.Root bind:ref bind:checked {...restProps}>
		{#snippet child({ props, checked: isChecked })}
			<button
				{...props}
				data-slot="switch"
				data-variant={isChecked ? 'themed' : 'secondary'}
				class={[
					'bare row ycenter round h-bs pad-xs shrink-0 focus-ring pointer spring spring-stiff',
					isChecked ? 'pl-lg' : 'pr-lg',
					className
				]}
			>
				{#if children}
					{@render children({ checked: isChecked })}
				{:else}
					<SwitchThumb />
				{/if}
			</button>
		{/snippet}
	</BitsSwitch.Root>
{/if}
