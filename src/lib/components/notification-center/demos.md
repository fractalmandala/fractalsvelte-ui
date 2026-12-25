# Notification Center demos

Every entry is one `PreviewStage` on `/components/notification-center`, tagged `demo="<id>"`.

- `basic` — bell trigger with a capped unread badge opening a panel of expandable, dismissible entries.

```svelte
<script>
	import { NotificationCenter } from '@fractaldesign/fractalsvelte-ui/notification-center';

	const notifications = [
		{ id: 'build', title: 'Render pipeline passed', body: 'Frame 240 landed green.', time: '2m', tone: 'success' },
		{ id: 'review', title: 'Rhea requested changes', body: 'Two comments on the easing table.', time: '18m', tone: 'info' }
	];
</script>

<NotificationCenter.Root {notifications} label="Inbox">
	<NotificationCenter.Trigger />
	<NotificationCenter.Portal>
		<NotificationCenter.Panel heading="Notifications">
			<NotificationCenter.List />
		</NotificationCenter.Panel>
	</NotificationCenter.Portal>
</NotificationCenter.Root>
```

- `counts` — the three unread affordances side by side: none, bare dot, numeric badge.

```svelte
<script>
	import { NotificationCenter } from '@fractaldesign/fractalsvelte-ui/notification-center';

	const notifications = [{ id: 'storage', title: 'Asset cache at 82%', time: '1h', tone: 'warning' }];
</script>

{#each ['none', 'dot', 'badge'] as count (count)}
	<NotificationCenter.Root {notifications} label="{count} indicator">
		<NotificationCenter.Trigger {count} />
		<NotificationCenter.Portal>
			<NotificationCenter.Panel heading="{count} indicator">
				<NotificationCenter.List />
			</NotificationCenter.Panel>
		</NotificationCenter.Portal>
	</NotificationCenter.Root>
{/each}
```

- `grouped` — consecutive `group` keys rendered as rule-topped headings with actor avatars.

```svelte
<script>
	import { NotificationCenter } from '@fractaldesign/fractalsvelte-ui/notification-center';

	const notifications = [
		{ id: 'deploy', title: 'Release 4.2 is live', time: 'Mon', tone: 'success', group: 'Earlier this week' },
		{ id: 'invite', title: 'Two collaborators joined', time: 'Mon', tone: 'neutral', group: 'Earlier this week', actor: { name: 'Nikhil S' } },
		{ id: 'schedule', title: 'Review moved to Thursday', time: 'Tue', tone: 'info', group: 'Today' }
	];
</script>

<NotificationCenter.Root {notifications} label="Activity">
	<NotificationCenter.Trigger count="dot" />
	<NotificationCenter.Portal>
		<NotificationCenter.Panel heading="Activity" width="width-lg" maxHeight="max-h-bs">
			<NotificationCenter.List />
		</NotificationCenter.Panel>
	</NotificationCenter.Portal>
</NotificationCenter.Root>
```

- `filters` — panel arriving on the unread filter, with the close and mark-all chrome disabled.

```svelte
<script>
	import { NotificationCenter } from '@fractaldesign/fractalsvelte-ui/notification-center';

	const notifications = [
		{ id: 'build', title: 'Render pipeline passed', time: '2m', tone: 'success' },
		{ id: 'deploy', title: 'Release 4.2 is live', time: 'Mon', tone: 'success', read: true }
	];
</script>

<NotificationCenter.Root {notifications} filter="unread" label="Unread only">
	<NotificationCenter.Trigger />
	<NotificationCenter.Portal>
		<NotificationCenter.Panel heading="Unread" close={false} markAll={false}>
			<NotificationCenter.List unreadMarker={false} empty="Nothing unread." />
		</NotificationCenter.Panel>
	</NotificationCenter.Portal>
</NotificationCenter.Root>
```

- `empty` — caught-up state: read entries only, plus a cleared feed with custom copy.

```svelte
<script>
	import { NotificationCenter } from '@fractaldesign/fractalsvelte-ui/notification-center';

	const caughtUp = [{ id: 'build', title: 'Render pipeline passed', time: '2m', tone: 'success', read: true }];
</script>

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
```
