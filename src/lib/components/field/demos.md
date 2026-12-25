# Field Demos

- `composed` — Label, Input, helper description, and validation error.

```svelte
<script>
	import { Field } from '@fractaldesign/fractalsvelte-ui/field';
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';

	const uid = $props.id();
	let handle = $state('');
</script>

<Field.Root>
	<Label.Root for={uid}>Handle</Label.Root>
	<Input.Root id={uid} bind:value={handle} placeholder="amrit" invalid={handle.includes(' ')} />
	{#if handle.includes(' ')}
		<Field.Error>Handles cannot contain spaces.</Field.Error>
	{:else}
		<Field.Description>Lowercase letters, numbers, and underscores only.</Field.Description>
	{/if}
</Field.Root>
```
