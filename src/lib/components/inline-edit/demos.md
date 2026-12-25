# InlineEdit demos

Every entry is one `PreviewStage` on `/components/inline-edit`, tagged `demo="<id>"`.

- `title` — click, Enter or F2 opens the field; Enter or blur commits, Escape cancels, and the Actions row mirrors both.

```svelte
<script>
	import { InlineEdit } from '@fractaldesign/fractalsvelte-ui/inline-edit';

	let value = $state('Fracoder shell');
</script>

<InlineEdit.Root bind:value label="Project name" placeholder="Untitled project">
	<InlineEdit.Display />
	<InlineEdit.Field />
	<InlineEdit.Actions />
</InlineEdit.Root>
```

- `async` — promise-backed save with the pending state blocking re-entry and a rejected save rolling the value back.

```svelte
<script lang="ts">
	import { InlineEdit } from '@fractaldesign/fractalsvelte-ui/inline-edit';

	let value = $state('A local-first editor.');

	function save(next: string) {
		return new Promise((resolve, reject) => {
			setTimeout(() => (next.toLowerCase().includes('reject') ? reject() : resolve()), 1100);
		});
	}
</script>

<InlineEdit.Root bind:value label="Summary" onSave={save}>
	<InlineEdit.Display variant="body" />
	<InlineEdit.Field />
	<InlineEdit.Message />
</InlineEdit.Root>
```

- `validate` — a validator that holds the field open, marks it `aria-invalid` and reports through `InlineEdit.Message`.

```svelte
<script lang="ts">
	import { InlineEdit } from '@fractaldesign/fractalsvelte-ui/inline-edit';

	let value = $state('fracoder');

	function validateSlug(next: string) {
		if (next === '') return 'A slug cannot be empty.';
		if (!/^[a-z0-9-]+$/.test(next)) return 'Lowercase letters, digits and dashes only.';
		return null;
	}
</script>

<InlineEdit.Root bind:value label="Route slug" placeholder="route-slug" validate={validateSlug}>
	<InlineEdit.Display variant="body" emptyText="No slug set" />
	<InlineEdit.Field />
	<InlineEdit.Message />
</InlineEdit.Root>
```

- `multiline` — `Textarea.Root` editing where Shift+Enter breaks a line, plus an `editable={false}` read-only face.

```svelte
<script>
	import { InlineEdit } from '@fractaldesign/fractalsvelte-ui/inline-edit';

	let notes = $state('Wave five');
	let reviewer = $state('reviewed-by-ars');
</script>

<InlineEdit.Root bind:value={notes} label="Release notes" multiline placeholder="Describe the release">
	<InlineEdit.Display variant="body" />
	<InlineEdit.Field />
	<InlineEdit.Actions />
</InlineEdit.Root>

<InlineEdit.Root bind:value={reviewer} label="Reviewer" editable={false}>
	<InlineEdit.Display variant="body" />
</InlineEdit.Root>
```
