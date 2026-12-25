# MentionInput demos

Every entry is one `PreviewStage` on `/components/mention-input`, tagged `demo="<id>"`.

- `basic` — single-line input with a filtered team roster; live text and last insertion readouts.

```svelte
<script>
	import { MentionInput } from '@fractaldesign/fractalsvelte-ui/mention-input';

	let value = $state('');
	let query = $state('');
</script>

<MentionInput.Root bind:value bind:query label="Team mentions">
	<MentionInput.Field placeholder="Ping a teammate with @..." />
	<MentionInput.Popup>
		<MentionInput.Item value="ada" label="Ada Lovelace" detail="Engine lead" />
		<MentionInput.Item value="grace" label="Grace Hopper" detail="Compiler team" />
		<MentionInput.Empty />
	</MentionInput.Popup>
</MentionInput.Root>
```

- `symbols` — two trigger symbols (`@` for people, `:` for emoji) switching the option source.

```svelte
<script>
	import { MentionInput } from '@fractaldesign/fractalsvelte-ui/mention-input';

	let value = $state('');
	let query = $state('');
	let symbol = $state('@');
</script>

<MentionInput.Root bind:value bind:query label="People and emoji" symbols={['@', ':']} onQueryChange={(_q, s) => (symbol = s)}>
	<MentionInput.Field placeholder="Try @ada or :fire ..." />
	<MentionInput.Popup>
		<MentionInput.Item value="ada" label="Ada Lovelace" />
		<MentionInput.Item value="fire" label="fire" />
		<MentionInput.Empty text={`Nothing for ${symbol}`} />
	</MentionInput.Popup>
</MentionInput.Root>
```

- `multiline` — textarea composer with `spaceAfter`, Enter accepting the highlight and Shift+Enter newlines.

```svelte
<script>
	import { MentionInput } from '@fractaldesign/fractalsvelte-ui/mention-input';

	let value = $state('');
	let query = $state('');
</script>

<MentionInput.Root bind:value bind:query label="Reply" multiline spaceAfter>
	<MentionInput.Field rows={4} placeholder="Write a reply, mention with @..." />
	<MentionInput.Popup maxHeight="max-h-md">
		<MentionInput.Item value="ada" label="Ada Lovelace" />
		<MentionInput.Item value="kai" label="Kai Ostrom" />
		<MentionInput.Empty />
	</MentionInput.Popup>
</MentionInput.Root>
```

- `custom-rows` — `leading`, `trailing` and `detail` option slots for initials, roles and shortcuts.

```svelte
<script lang="ts">
	import { MentionInput, type MentionInputItemState } from '@fractaldesign/fractalsvelte-ui/mention-input';

	let value = $state('');
	let query = $state('');
</script>

<MentionInput.Root bind:value bind:query label="Styled mentions">
	<MentionInput.Field placeholder="Mention someone with a rich row..." />
	<MentionInput.Popup>
		<MentionInput.Item value="ada" label="Ada Lovelace" detail="Engine lead">
			{#snippet leading(state: MentionInputItemState)}
				<span>AL</span>
			{/snippet}
			{#snippet trailing(state: MentionInputItemState)}
				<span>Enter to insert</span>
			{/snippet}
		</MentionInput.Item>
	</MentionInput.Popup>
</MentionInput.Root>
```

- `states` — disabled options, `showWhenEmpty` with `MentionInput.Empty`, a disabled root and `placement="top"`.

```svelte
<script>
	import { MentionInput } from '@fractaldesign/fractalsvelte-ui/mention-input';

	let value = $state('');
	let query = $state('');
</script>

<MentionInput.Root bind:value bind:query label="Empty state mentions" showWhenEmpty placement="top">
	<MentionInput.Field placeholder="Type @zzz to see the empty state..." />
	<MentionInput.Popup>
		<MentionInput.Item value="noor" label="Noor Aziz" disabled />
		<MentionInput.Empty text={`No teammate matches "${query}"`} />
	</MentionInput.Popup>
</MentionInput.Root>

<MentionInput.Root value="@ada was mentioned before" label="Disabled mentions" disabled>
	<MentionInput.Field placeholder="Disabled field" />
</MentionInput.Root>
```
