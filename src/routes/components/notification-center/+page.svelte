<script lang="ts">
	import { luCalendarDays, luRocket, luUserRoundPlus } from '@fractaldesign/icons/lucide';
	import {
		NotificationCenter,
		type NotificationCenterEntry
	} from '@fractaldesign/fractalsvelte-ui/notification-center';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/notification-center/api.md?raw';
	import comments from '../../../lib/components/notification-center/comments.md?raw';
	import demos from '../../../lib/components/notification-center/demos.md?raw';

	const inbox: NotificationCenterEntry[] = [
		{
			id: 'build-green',
			title: 'Render pipeline passed',
			body: 'Frame 240 landed green in 41s. No visual diffs against the baseline.',
			time: '2m',
			datetime: '2026-12-24T09:41:00Z',
			tone: 'success',
			group: 'Today',
			actor: { name: 'Amrit R.' }
		},
		{
			id: 'review-request',
			title: 'Rhea requested changes',
			body: 'Two comments on the easing table, both about the settle duration.',
			time: '18m',
			datetime: '2026-12-24T09:25:00Z',
			tone: 'info',
			group: 'Today',
			actor: { name: 'Rhea Kapoor' }
		},
		{
			id: 'storage',
			title: 'Asset cache at 82%',
			body: 'Clear the stale derivative set before the next batch upload.',
			time: '1h',
			datetime: '2026-12-24T08:40:00Z',
			tone: 'warning',
			group: 'Today'
		}
	];

	const released: NotificationCenterEntry[] = [
		{
			id: 'v4-deploy',
			title: 'Release 4.2 is live',
			body: 'Edge functions rolled out to every region.',
			time: 'Mon',
			tone: 'success',
			group: 'Earlier this week',
			icon: luRocket,
			href: '/components/banner'
		},
		{
			id: 'invite',
			title: 'Two collaborators joined',
			body: 'Nikhil and Sena accepted the workspace invite.',
			time: 'Mon',
			tone: 'neutral',
			group: 'Earlier this week',
			icon: luUserRoundPlus,
			actor: { name: 'Nikhil S' }
		},
		{
			id: 'schedule',
			title: 'Review moved to Thursday',
			body: 'The surface audit now runs after the token freeze.',
			time: 'Tue',
			tone: 'info',
			group: 'Earlier this week',
			icon: luCalendarDays
		}
	];

	const caughtUp: NotificationCenterEntry[] = inbox.map((entry) => ({ ...entry, read: true }));
	const COUNTS = ['none', 'dot', 'badge'] as const;
</script>

<header class="page-header">
	<h1 class="page-title">Notification Center</h1>
	<p class="page-desc text-secondary">
		A trigger, an unread affordance and a floating feed with read state, grouping and a full
		keyboard contract. Built on the library's own popover wrapper.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Unread feed"
		description="Expand an entry for its actions, dismiss it, or mark everything read in one pass."
		align="top"
	>
		<NotificationCenter.Root notifications={inbox} label="Inbox">
			<NotificationCenter.Trigger />
			<NotificationCenter.Portal>
				<NotificationCenter.Panel heading="Notifications">
					<NotificationCenter.List />
				</NotificationCenter.Panel>
			</NotificationCenter.Portal>
		</NotificationCenter.Root>
	</PreviewStage>

	<PreviewStage
		demo="counts"
		demos={demos}
		title="Unread affordance"
		description="None, a bare dot, or a badge that caps at nine plus."
		align="center"
	>
		<div class="row ycenter gap-lg wrap">
			{#each COUNTS as count (count)}
				<NotificationCenter.Root notifications={inbox} label="{count} indicator">
					<NotificationCenter.Trigger {count} />
					<NotificationCenter.Portal>
						<NotificationCenter.Panel heading="{count} indicator">
							<NotificationCenter.List />
						</NotificationCenter.Panel>
					</NotificationCenter.Portal>
				</NotificationCenter.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grouped"
		demos={demos}
		title="Grouped feed"
		description="Consecutive group keys collapse under one rule-topped heading."
		align="top"
	>
		<NotificationCenter.Root notifications={released} label="Activity">
			<NotificationCenter.Trigger count="dot" />
			<NotificationCenter.Portal>
				<NotificationCenter.Panel heading="Activity" width="width-lg" maxHeight="max-h-bs">
					<NotificationCenter.List />
				</NotificationCenter.Panel>
			</NotificationCenter.Portal>
		</NotificationCenter.Root>
	</PreviewStage>

	<PreviewStage
		demo="filters"
		demos={demos}
		title="Unread filter"
		description="Opens straight onto the unread cut, with the chrome actions switched off."
		align="top"
	>
		<NotificationCenter.Root
			notifications={[...inbox, ...released]}
			filter="unread"
			label="Unread only"
		>
			<NotificationCenter.Trigger />
			<NotificationCenter.Portal>
				<NotificationCenter.Panel
					heading="Unread"
					close={false}
					markAll={false}
					maxHeight="max-h-md"
				>
					<NotificationCenter.List unreadMarker={false} empty="Nothing unread." />
				</NotificationCenter.Panel>
			</NotificationCenter.Portal>
		</NotificationCenter.Root>
	</PreviewStage>

	<PreviewStage
		demo="empty"
		demos={demos}
		title="Caught up"
		description="Read entries collapse into the footer sweep; an empty feed keeps its own copy."
		align="top"
	>
		<div class="row ytop gap-xl wrap">
			<NotificationCenter.Root notifications={caughtUp} label="All read">
				<NotificationCenter.Trigger />
				<NotificationCenter.Portal>
					<NotificationCenter.Panel heading="All read">
						<NotificationCenter.List />
					</NotificationCenter.Panel>
				</NotificationCenter.Portal>
			</NotificationCenter.Root>
			<NotificationCenter.Root notifications={[]} label="Quiet">
				<NotificationCenter.Trigger count="dot" />
				<NotificationCenter.Portal>
					<NotificationCenter.Panel heading="Quiet" filters={false}>
						<NotificationCenter.List empty="No updates have arrived today." />
					</NotificationCenter.Panel>
				</NotificationCenter.Portal>
			</NotificationCenter.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
