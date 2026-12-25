# Card Demos

- `surfaces` — Elevated, outlined, and paneled card surfaces.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Card } from '@fractaldesign/fractalsvelte-ui/card';
</script>

{#each ['elevated', 'outlined', 'paneled'] as surface (surface)}
	<Card.Root {surface} class="measure-md wfull">
		<Card.Title>{surface}</Card.Title>
		<Card.Description>Composable card built with surface tokens.</Card.Description>
		<Card.Footer class="xright">
			<Button.Root variant="outline" size="h-md">Inspect</Button.Root>
		</Card.Footer>
	</Card.Root>
{/each}
```
