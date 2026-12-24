<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowRight, luCheck, luCircleDot, luInbox, luX } from '@fractaldesign/icons/lucide';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import { Avatar } from '../avatar/index.js';
	import { useNotificationCenterContext } from './context.js';
	import {
		NOTIFICATION_TONE_ICON,
		notificationGroupBy,
		notificationInitials,
		type NotificationCenterEntry
	} from './notification-center-tokens.js';

	export interface NotificationCenterListProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'style'
			| 'value'
			| 'label'
			| 'icon'
			| 'open'
			| 'prefix'
			| 'onkeydown'
			| 'filter'
			| 'group'
			| 'shape'
			| 'content'
			| 'src'
			| 'alt'
			| 'datetime'
			| 'type'
			| 'href'
		> {
		empty?: string;
		groupHeadings?: boolean;
		unreadMarker?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		empty = 'Nothing here yet.',
		groupHeadings = true,
		unreadMarker = true,
		ref = $bindable(null),
		class: className,
		...restProps
	}: NotificationCenterListProps = $props();

	const nc = useNotificationCenterContext();
	const groups = $derived(notificationGroupBy(nc.visible()));
	const order = $derived(nc.visible().map((entry) => entry.id));
	const rovingId = $derived(nc.activeId() ?? order[0] ?? null);
	const listLabel = $derived(nc.filter() === 'unread' ? 'Unread updates' : 'All updates');

	function track(node: HTMLButtonElement, id: string) {
		nc.registerNode(id, node);
		return {
			destroy: () => nc.registerNode(id, null)
		};
	}

	function move(delta: number, edge: 'first' | 'last' | null = null) {
		if (order.length === 0) return;
		const at = rovingId ? order.indexOf(rovingId) : -1;
		let next = at;
		if (edge === 'first') next = 0;
		else if (edge === 'last') next = order.length - 1;
		else next = Math.min(order.length - 1, Math.max(0, at + delta));
		const id = order[next];
		if (!id) return;
		nc.setActive(id);
		nc.focusItem(id);
	}

	function onKeyDown(event: KeyboardEvent) {
		const key = event.key;
		const entry = nc.visible().find((candidate) => candidate.id === rovingId);
		if (key === 'ArrowDown' || key === 'ArrowUp') {
			event.preventDefault();
			move(key === 'ArrowDown' ? 1 : -1);
			return;
		}
		if (key === 'Home' || key === 'End') {
			event.preventDefault();
			move(0, key === 'Home' ? 'first' : 'last');
			return;
		}
		if (!entry) return;
		if (key === 'Escape') {
			event.stopPropagation();
			nc.close();
			return;
		}
		if (key === 'm' || key === 'M') {
			event.preventDefault();
			nc.setRead(entry.id, !entry.read);
			return;
		}
		if (key === 'Backspace' || key === 'Delete') {
			event.preventDefault();
			nc.dismiss(entry.id);
		}
	}
</script>

<div
	bind:this={ref}
	data-slot="notification-center-list"
	class={['box min0 wfull', className]}
	onkeydown={onKeyDown}
	{...restProps}
>
	{#if order.length === 0}
		<div
			class="box xcenter gap-sm pad-lg text-primary"
			data-slot="notification-center-empty"
		>
			<Icon icon={luInbox} size={22} />
			<strong class="text-sm weight-600">{nc.filter() === 'unread' ? 'Nothing unread' : 'All clear'}</strong>
			<span class="text-xs text-muted ta-c">{empty}</span>
			{#if nc.filter() === 'unread' && nc.totalCount() > 0}
				<button
					type="button"
					onclick={() => nc.setFilter('all')}
					class="bare row ycenter gap-xs mincurved px-sm py-xs text-xs link pointer focus-ring"
				>
					View all updates
				</button>
			{/if}
		</div>
	{:else}
		<ul role="list" aria-label={listLabel} class="box gap-xs min0 wfull">
			{#each groups as group (group.key)}
				{#if groupHeadings && group.label}
					{@const headingId = nc.uid(`group-${group.key}`)}
					<li
						class="row ycenter gap-sm wfull pt-sm text-xs text-muted weight-600 tt-u ls-wide-lg"
						role="presentation"
					>
						<span id={headingId}>{group.label}</span>
						<span class="grow bb-dash" aria-hidden="true"></span>
					</li>
				{/if}
				{#each group.items as entry (entry.id)}
					{@const expanded = nc.expandedId() === entry.id}
					{@const tone = entry.tone ?? 'info'}
					<li
						class={['box gap-xs min0 wfull', entry.read ? 'text-secondary' : 'text-primary']}
						role="listitem"
						data-read={entry.read}
					>
						<div class="row ytop gap-sm wfull min0">
							{#if entry.actor}
								<Avatar.Root size="h-lg" shape="round">
									{#if entry.actor.src}
										<Avatar.Image src={entry.actor.src} alt={entry.actor.name} />
									{/if}
									<Avatar.Fallback>{entry.actor.initials ?? notificationInitials(entry.actor.name)}</Avatar.Fallback>
								</Avatar.Root>
							{:else}
								<span
									class={[
										'row xcenter ycenter shrink-0 mincurved square h-lg border-subtle',
										TONE_TEXT_CLASS[tone]
									]}
									aria-hidden="true"
								>
									<Icon icon={entry.icon ?? NOTIFICATION_TONE_ICON[tone]} size={15} />
								</span>
							{/if}
							<button
								type="button"
								tabindex={rovingId === entry.id ? 0 : -1}
								aria-expanded={expanded}
								aria-label="{entry.title}{entry.read ? '' : ', unread'}"
								onclick={() => nc.toggleExpanded(entry.id)}
								onfocus={() => nc.setActive(entry.id)}
								use:track={entry.id}
								class={[
									'bare row xleft ytop gap-xs grow min0 ta-l mincurved px-sm py-xs pointer focus-ring',
									expanded ? 'bg-panel' : 'state-hover'
								]}
							>
								<span class="row ycenter xbetween gap-sm wfull">
									<span class="row ycenter gap-xs min0">
										<span class="truncate text-sm weight-600">{entry.title}</span>
										{#if unreadMarker && !entry.read}
											<span class="dot text-theme shrink-0" aria-hidden="true"></span>
										{/if}
									</span>
									{#if entry.time}
										<span class="text-xs text-muted shrink-0 tabular-nums">{entry.time}</span>
									{/if}
								</span>
								{#if entry.body}
									<span class="text-xs text-secondary lh15">{entry.body}</span>
								{/if}
							</button>
						</div>
						{#if expanded}
							<div
								class="row ycenter xbetween gap-sm pl-2xl wfull"
								data-slot="notification-center-item-actions"
							>
								<div class="row ycenter gap-xs">
									<button
										type="button"
										onclick={() => nc.setRead(entry.id, !entry.read)}
										class="bare row ycenter gap-xs mincurved px-sm py-xs text-xs text-secondary pointer focus-ring"
									>
										<Icon icon={entry.read ? luCircleDot : luCheck} size={13} />
										{entry.read ? 'Mark unread' : 'Mark read'}
									</button>
									{#if entry.href}
										<a
											href={entry.href}
											class="row ycenter gap-xs text-xs link underline-none"
										>
											Open
											<Icon icon={luArrowRight} size={13} />
										</a>
									{/if}
								</div>
								<button
									type="button"
									onclick={() => nc.dismiss(entry.id)}
									class="bare row ycenter gap-xs mincurved px-sm py-xs text-xs text-muted pointer focus-ring"
								>
									<Icon icon={luX} size={13} />
									Dismiss
								</button>
							</div>
						{/if}
					</li>
				{/each}
			{/each}
		</ul>
	{/if}
</div>
