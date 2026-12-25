# Split Button Demos

Every entry is one `PreviewStage` on `/components/split-button`, tagged `demo="<id>"`.

- `basic-save` — primary Save action fused with a chevron disclosure of save variants.

```svelte
<script>
	import { luSave } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/icons';
	import { SplitButton } from '@fractaldesign/fractalsvelte-ui/split-button';
	let lastAction = $state('Idle');
</script>

<SplitButton.Root>
	<SplitButton.Action onclick={() => (lastAction = 'Saved draft')}>
		<Icon icon={luSave} size={15} />
		<span>Save</span>
	</SplitButton.Action>
	<SplitButton.Trigger label="More save options" />
	<SplitButton.Portal>
		<SplitButton.Content align="end">
			<SplitButton.Item onSelect={() => (lastAction = 'Saved as copy')}>Save a copy</SplitButton.Item>
			<SplitButton.Item onSelect={() => (lastAction = 'Published')}>Publish</SplitButton.Item>
		</SplitButton.Content>
	</SplitButton.Portal>
</SplitButton.Root>
```

- `visual-axes` — group variants, tones and height steps shared by both halves.

```svelte
<script>
	import { SplitButton } from '@fractaldesign/fractalsvelte-ui/split-button';
</script>

<SplitButton.Root variant="outline" size="h-md">
	<SplitButton.Action>Share</SplitButton.Action>
	<SplitButton.Trigger label="Share options" />
	<SplitButton.Portal>
		<SplitButton.Content align="end">
			<SplitButton.Item>Copy link</SplitButton.Item>
		</SplitButton.Content>
	</SplitButton.Portal>
</SplitButton.Root>

<SplitButton.Root tone="danger" size="h-bs">
	<SplitButton.Action>Remove</SplitButton.Action>
	<SplitButton.Trigger label="Removal options" />
	<SplitButton.Portal>
		<SplitButton.Content align="end">
			<SplitButton.Item>Delete draft</SplitButton.Item>
		</SplitButton.Content>
	</SplitButton.Portal>
</SplitButton.Root>
```

- `grouped-menu` — menu with group headings, a separator and a danger-tone item.

```svelte
<script>
	import { SplitButton } from '@fractaldesign/fractalsvelte-ui/split-button';
</script>

<SplitButton.Root variant="ghost" shape="round">
	<SplitButton.Action>Open</SplitButton.Action>
	<SplitButton.Trigger label="Document actions" />
	<SplitButton.Portal>
		<SplitButton.Content align="end" width="width-sm">
			<SplitButton.Group>
				<SplitButton.GroupHeading>Document</SplitButton.GroupHeading>
				<SplitButton.Item>Rename &amp; save</SplitButton.Item>
			</SplitButton.Group>
			<SplitButton.Separator />
			<SplitButton.Group>
				<SplitButton.GroupHeading>Danger zone</SplitButton.GroupHeading>
				<SplitButton.Item tone="danger">Archive project</SplitButton.Item>
			</SplitButton.Group>
		</SplitButton.Content>
	</SplitButton.Portal>
</SplitButton.Root>
```
