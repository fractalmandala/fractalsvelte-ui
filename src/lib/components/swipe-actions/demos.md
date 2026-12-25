# SwipeActions demos

Every entry is one `PreviewStage` on `/components/swipe-actions`, tagged `demo="<id>"`.

- `trailing` — inbox rows with Archive and Delete trailing actions and a pointer-captured rubber-banded swipe.

```svelte
<script lang="ts">
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';

	const trailing: SwipeAction[] = [
		{ label: 'Archive', tone: 'neutral', onSelect: () => console.log('archived') },
		{ label: 'Delete', tone: 'danger', onSelect: () => console.log('deleted') }
	];
</script>

<SwipeActions.Root label="Inbox" gap="gap-sm">
	<SwipeActions.Row label="Message from Nova Reyes" {trailing}>
		<span>Quarterly DSP budget</span>
	</SwipeActions.Row>
</SwipeActions.Root>
```

- `both-sides` — leading Pin/Flag and trailing Delete on the same rows; opening one side snaps the other closed.

```svelte
<script lang="ts">
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';

	const leading: SwipeAction[] = [
		{ label: 'Pin', tone: 'accent', onSelect: () => console.log('pinned') },
		{ label: 'Flag', tone: 'warning', onSelect: () => console.log('flagged') }
	];
	const trailing: SwipeAction[] = [
		{ label: 'Delete', tone: 'danger', onSelect: () => console.log('deleted') }
	];
</script>

<SwipeActions.Root label="Threads" gap="gap-sm">
	<SwipeActions.Row label="Thread from Ada Lovelace" {leading} {trailing}>
		<span>Engine sync notes</span>
	</SwipeActions.Row>
</SwipeActions.Root>
```

- `full-swipe` — fullSwipe releases past the reveal run the side's primary action instead of staying open.

```svelte
<script lang="ts">
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';

	const trailing: SwipeAction[] = [
		{ label: 'Done', tone: 'success', onSelect: () => console.log('completed') }
	];
</script>

<SwipeActions.Root label="Tasks" gap="gap-sm">
	<SwipeActions.Row label="Task: ship wave 78" {trailing} fullSwipe>
		<span>Ship wave 78 lanes</span>
	</SwipeActions.Row>
</SwipeActions.Root>
```

- `keyboard` — no-swipe operation: Tab into a row, ArrowLeft/ArrowRight toggle reveal, Tab walks the buttons, Enter runs, Escape hides.

```svelte
<script lang="ts">
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';

	let open = $state(false);
	const trailing: SwipeAction[] = [
		{ label: 'Archive', tone: 'neutral', onSelect: () => console.log('archived') },
		{ label: 'Delete', tone: 'danger', onSelect: () => console.log('deleted') }
	];
</script>

<SwipeActions.Root label="Shortcuts drill" gap="gap-sm">
	<SwipeActions.Row bind:open label="Row: quarterly report" {trailing}>
		<span>Quarterly report.pdf</span>
	</SwipeActions.Row>
</SwipeActions.Root>
```

- `tones` — every action tone plus keepRow so the stay-open editing row never snaps back.

```svelte
<script lang="ts">
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';

	const trailing: SwipeAction[] = [
		{ label: 'Edit', tone: 'neutral', keepRow: true, onSelect: () => console.log('edit') },
		{ label: 'Send', tone: 'accent', onSelect: () => console.log('send') },
		{ label: 'Snooze', tone: 'info', onSelect: () => console.log('snooze') },
		{ label: 'Archive', tone: 'success', onSelect: () => console.log('archive') },
		{ label: 'Spam', tone: 'warning', disabled: true, onSelect: () => console.log('spam') },
		{ label: 'Delete', tone: 'danger', onSelect: () => console.log('delete') }
	];
</script>

<SwipeActions.Root label="Tone samples" gap="gap-sm">
	<SwipeActions.Row label="Row: tone sample" {trailing}>
		<span>Swipe left slowly — six tones are parked under this row.</span>
	</SwipeActions.Row>
</SwipeActions.Root>
```
