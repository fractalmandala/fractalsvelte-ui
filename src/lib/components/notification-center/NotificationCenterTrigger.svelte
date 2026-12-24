<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBell } from '@fractaldesign/icons/lucide';
	import type { IconData } from '@fractaldesign/icons';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size, TextSize, Variant } from '../../tokens.js';
	import { Popover } from '../popover/index.js';
	import { useNotificationCenterContext } from './context.js';
	import { notificationCountLabel, type NotificationCenterCount } from './notification-center-tokens.js';

	export interface NotificationCenterTriggerProps {
		icon?: IconData;
		count?: NotificationCenterCount;
		label?: string;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		type?: 'button' | 'submit' | 'reset';
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		icon = luBell,
		count = 'badge',
		label,
		variant = 'ghost',
		size = 'h-lg',
		shape = 'modern',
		textSize = 'text-md',
		type = 'button',
		ref = $bindable(null),
		class: className,
		children
	}: NotificationCenterTriggerProps = $props();

	const nc = useNotificationCenterContext();
	const fallbackLabel = $derived(label ?? nc.label());
	const unread = $derived(nc.unreadCount());
	const ariaLabel = $derived(
		unread > 0 ? `${fallbackLabel}, ${unread} unread` : fallbackLabel
	);
</script>

<Popover.Trigger
	{type}
	{variant}
	{size}
	{shape}
	{textSize}
	bind:ref
	data-slot="notification-center-trigger"
	aria-label={ariaLabel}
	class={['row ycenter gap-xs relative', className]}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={icon} size={17} />
		{#if count === 'badge' && unread > 0}
			<span class="badge round text-xs bg-theme text-inverse shrink-0" aria-hidden="true">
				{notificationCountLabel(unread)}
			</span>
		{/if}
		{#if count === 'dot' && unread > 0}
			<span class="dot text-theme shrink-0" aria-hidden="true"></span>
		{/if}
	{/if}
</Popover.Trigger>
