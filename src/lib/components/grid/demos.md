# Grid demos

Each entry is one `PreviewStage` on `/components/grid`, tagged `demo="<id>"`.

- `columns` — two, three and four track grids folding responsively.

```svelte
<script>
	import { Grid } from '@fractaldesign/fractalsvelte-ui/grid';
</script>

<Grid.Root cols={2}><Grid.Cell>Cell 1</Grid.Cell><Grid.Cell>Cell 2</Grid.Cell></Grid.Root>
<Grid.Root cols={3}><Grid.Cell>Cell 1</Grid.Cell><Grid.Cell>Cell 2</Grid.Cell><Grid.Cell>Cell 3</Grid.Cell></Grid.Root>
<Grid.Root cols={4}><Grid.Cell>Cell 1</Grid.Cell><Grid.Cell>Cell 2</Grid.Cell><Grid.Cell>Cell 3</Grid.Cell><Grid.Cell>Cell 4</Grid.Cell></Grid.Root>
```

- `spans` — `Grid.Cell` spans covering multiple tracks of a six column grid.

```svelte
<script>
	import { Grid } from '@fractaldesign/fractalsvelte-ui/grid';
</script>

<Grid.Root cols={6}>
	<Grid.Cell span={4}>Span four</Grid.Cell>
	<Grid.Cell span={2}>Span two</Grid.Cell>
	<Grid.Cell span={3}>Span three</Grid.Cell>
	<Grid.Cell span={3}>Span three</Grid.Cell>
</Grid.Root>
```

- `gaps` — gap steps between the cells of a four track grid.

```svelte
<script>
	import { Grid } from '@fractaldesign/fractalsvelte-ui/grid';
</script>

<Grid.Root cols={4} gap="gap-xs"><Grid.Cell>gap-xs</Grid.Cell><Grid.Cell>gap-xs</Grid.Cell></Grid.Root>
<Grid.Root cols={4} gap="gap-bs"><Grid.Cell>gap-bs</Grid.Cell><Grid.Cell>gap-bs</Grid.Cell></Grid.Root>
<Grid.Root cols={4} gap="gap-xl"><Grid.Cell>gap-xl</Grid.Cell><Grid.Cell>gap-xl</Grid.Cell></Grid.Root>
```
