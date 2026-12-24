<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luEye, luEyeOff } from '@fractaldesign/icons/lucide';
	import { getPasswordFieldContext } from './context.js';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';

	export interface PasswordFieldToggleProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'type' | 'aria-pressed'> {
		showLabel?: string;
		hideLabel?: string;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet<[{ visible: boolean }]>;
	}

	let {
		showLabel = 'Show password',
		hideLabel = 'Hide password',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: PasswordFieldToggleProps = $props();

	const ctx = getPasswordFieldContext();
</script>

<button
	bind:this={ref}
	type="button"
	disabled={ctx.disabled()}
	aria-pressed={ctx.visible()}
	aria-label={ctx.visible() ? hideLabel : showLabel}
	data-slot="password-field-toggle"
	class={['bare row xcenter ycenter square shrink-0 select-none press focus-ring text-muted', className]}
	onclick={ctx.toggle}
	{...restProps}
>
	{#if children}
		{@render children({ visible: ctx.visible() })}
	{:else}
		<Icon icon={ctx.visible() ? luEyeOff : luEye} size={16} />
	{/if}
</button>
