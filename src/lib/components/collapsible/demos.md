# Collapsible demos

Every entry is one `PreviewStage` on `/components/collapsible`, tagged `demo="<id>"`.

- `interactive` — controlled open/closed toggle with trigger button, checkbox, and live state badge.

```svelte
<script>
	import { Collapsible } from '@fractaldesign/fractalsvelte-ui/collapsible';

	let open = $state(false);
</script>

<label class="row ycenter gap-sm">
	<input type="checkbox" bind:checked={open} />
	<span>Open</span>
</label>
<Collapsible.Root bind:open gap="gap-sm">
	<Collapsible.Trigger variant="outline">Release metadata</Collapsible.Trigger>
	<Collapsible.Content>
		<span>MIT</span>
	</Collapsible.Content>
</Collapsible.Root>
<span>{open ? 'Open' : 'Closed'}</span>
```

- `disabled` — disabled closed and disabled open collapsibles side by side.

```svelte
<script>
	import { Collapsible } from '@fractaldesign/fractalsvelte-ui/collapsible';
</script>

<Collapsible.Root open={false} disabled>
	<Collapsible.Trigger variant="outline">Release metadata</Collapsible.Trigger>
	<Collapsible.Content>
		<span>MIT</span>
	</Collapsible.Content>
</Collapsible.Root>
<Collapsible.Root open={true} disabled>
	<Collapsible.Trigger variant="outline">Release metadata</Collapsible.Trigger>
	<Collapsible.Content>
		<span>MIT</span>
	</Collapsible.Content>
</Collapsible.Root>
```
