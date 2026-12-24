<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheckCheck, luX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type {
		Align,
		ContainerShape,
		Gap,
		OverlaySurface,
		Pad,
		Side,
		Width
	} from '../../tokens.js';
	import { Popover } from '../popover/index.js';
	import { useNotificationCenterContext } from './context.js';
	import {
		NOTIFICATION_FILTERS,
		NOTIFICATION_FILTER_LABEL,
		notificationMaxHeightClass,
		type NotificationCenterFilter,
		type NotificationCenterMaxHeight
	} from './notification-center-tokens.js';

	export interface NotificationCenterPanelProps {
		heading?: string;
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		width?: Width;
		side?: Side;
		sideOffset?: number;
		align?: Align;
		maxHeight?: NotificationCenterMaxHeight;
		filters?: boolean;
		markAll?: boolean;
		close?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		heading,
		surface = 'elevated',
		shape = 'modern',
		pad = 'pad-md',
		gap = 'gap-sm',
		width = 'width-bs',
		side = 'bottom',
		sideOffset = 12,
		align = 'end',
		maxHeight = 'max-h-lg',
		filters = true,
		markAll = true,
		close = true,
		ref = $bindable(null),
		class: className,
		children
	}: NotificationCenterPanelProps = $props();

	const nc = useNotificationCenterContext();
	const title = $derived(heading ?? nc.label());
	const frameClass = $derived(notificationMaxHeightClass(maxHeight));
	const unread = $derived(nc.unreadCount());
	const read = $derived(nc.readCount());
	const current = $derived(nc.filter());
</script>

<Popover.Content
	{surface}
	{shape}
	{pad}
	{gap}
	{width}
	{side}
	{sideOffset}
	{align}
	bind:ref
	data-slot="notification-center-panel"
	class={['box min0 wfull', ...frameClass, className]}
>
	<div class="box gap-sm wfull min0" data-slot="notification-center-header">
		<div class="row ycenter xbetween gap-sm wfull">
			<div class="row ycenter gap-sm min0">
				<h2 class="text-md weight-600 text-primary truncate">{title}</h2>
				{#if unread > 0}
					<span class="badge round text-xs bg-theme text-inverse shrink-0">{unread}</span>
				{/if}
			</div>
			{#if close}
				<Popover.Close
					variant="ghost"
					size="h-sm"
					iconOnly
					aria-label="Close notifications"
					class="text-muted"
				>
					<Icon icon={luX} size={15} />
				</Popover.Close>
			{/if}
		</div>

		<p class="text-xs text-muted" role="status" aria-live="polite">{nc.summary()}</p>

		{#if filters}
			<div class="row ycenter xbetween gap-sm wfull">
				<div
					class="row ycenter gap-xs mincurved pad-xs bg-panel"
					role="group"
					aria-label="Filter notifications"
				>
					{#each NOTIFICATION_FILTERS as key (key)}
						<button
							type="button"
							aria-pressed={current === key}
							onclick={() => nc.setFilter(key as NotificationCenterFilter)}
							class={[
								'bare row ycenter gap-xs mincurved px-sm py-xs text-xs pointer focus-ring',
								current === key ? 'bg-button text-primary weight-600' : 'text-secondary'
							]}
						>
							{NOTIFICATION_FILTER_LABEL[key]}
							{#if key === 'unread' && unread > 0}
								<span class="dot text-theme" aria-hidden="true"></span>
							{/if}
						</button>
					{/each}
				</div>
				{#if markAll && unread > 0}
					<button
						type="button"
						onclick={() => nc.markAllRead()}
						class="bare row ycenter gap-xs mincurved px-sm py-xs text-xs text-secondary pointer focus-ring"
					>
						<Icon icon={luCheckCheck} size={14} />
						Mark all read
					</button>
				{/if}
			</div>
		{/if}
	</div>

	<div class={['box min0 wfull', gap]} data-slot="notification-center-body">
		{@render children?.()}
	</div>

	{#if read > 0}
		<div
			class="row ycenter xbetween gap-sm wfull bt-sub pt-sm text-xs text-muted"
			data-slot="notification-center-footer"
		>
			<span>{read} read</span>
			<button
				type="button"
				onclick={() => nc.clearRead()}
				class="bare row ycenter gap-xs mincurved px-sm py-xs pointer focus-ring link"
			>
				Clear read
			</button>
		</div>
	{/if}
</Popover.Content>
