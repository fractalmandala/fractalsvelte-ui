# Toast demos

Every entry is one `PreviewStage` on `/components/toast`, tagged `demo="<id>"`.

- `tones` — one toast per tone fired from buttons, showing icon, colour, and the danger alert role.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast, createToastController } from '@fractaldesign/fractalsvelte-ui/toast';

	const toasts = createToastController({ limit: 4 });
</script>

<Toast.Root side="top" align="center" label="Tone examples" controller={toasts}>
	<Toast.Stack />
</Toast.Root>

<Button.Root onclick={() => toasts.show({ title: 'Draft saved', tone: 'neutral' })}>neutral</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'New version', tone: 'info' })}>info</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'Export finished', tone: 'success' })}>success</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'Storage low', tone: 'warning' })}>warning</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'Sync failed', tone: 'danger' })}>danger</Button.Root>
```

- `queue` — imperative controller: push, cap at the limit, update-in-place turning a loading toast into success, and dismiss-all.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast, createToastController } from '@fractaldesign/fractalsvelte-ui/toast';

	const toasts = createToastController({ duration: 6000, limit: 3 });

	function runImport() {
		toasts.show({ id: 'import', title: 'Importing dataset…', tone: 'info', duration: Infinity });
		setTimeout(() => toasts.update('import', { title: 'Import complete', tone: 'success' }), 1800);
	}
</script>

<Toast.Root label="Queue notifications" controller={toasts}>
	<Toast.Stack limit={3} />
</Toast.Root>

<Button.Root onclick={runImport}>Import</Button.Root>
<Button.Root onclick={() => toasts.dismiss()}>Dismiss all</Button.Root>
```

- `declarative` — `Toast.Item` children written directly in markup with `bind:open` and custom content.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast } from '@fractaldesign/fractalsvelte-ui/toast';

	let open = $state(true);
</script>

<Toast.Root side="bottom" align="start" label="Inbox notifications">
	<Toast.Item bind:open tone="warning" title="Storage almost full" description="87% of the quota is used." duration={Infinity}>
		<Button.Root onclick={() => (open = false)}>Remind me later</Button.Root>
	</Toast.Item>
</Toast.Root>

<Button.Root onclick={() => (open = true)}>Show storage toast</Button.Root>
```

- `pause-progress` — sticky-duration toasts with visible countdown bars that pause on hover and on focus within.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast, createToastController } from '@fractaldesign/fractalsvelte-ui/toast';

	const toasts = createToastController({ limit: 4 });
</script>

<Toast.Root side="top" align="end" label="Timer examples" controller={toasts}>
	<Toast.Stack />
</Toast.Root>

<Button.Root onclick={() => toasts.show({ title: 'Ten-second countdown', description: 'Hover to pause the bar.', tone: 'info', duration: 10000 })}>
	Push 10s toast
</Button.Root>
<Button.Root onclick={() => toasts.dismiss()}>Clear</Button.Root>
```

- `actions` — undo-style action toast, `keepsOpen` action, and non-dismissible pinned toast.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast, createToastController } from '@fractaldesign/fractalsvelte-ui/toast';

	const toasts = createToastController({ duration: 7000, limit: 4 });
</script>

<Toast.Root side="bottom" align="center" label="Action notifications" controller={toasts}>
	<Toast.Stack />
</Toast.Root>

<Button.Root onclick={() => toasts.show({ title: 'Archived 3 projects', action: { label: 'Undo', onClick: () => toasts.dismiss() } })}>Archive</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'Deploy started', action: { label: 'View logs', keepsOpen: true, onClick: () => {} } })}>Deploy</Button.Root>
<Button.Root onclick={() => toasts.show({ title: 'Payment expired', tone: 'danger', duration: Infinity, dismissible: false })}>Pin</Button.Root>
```
