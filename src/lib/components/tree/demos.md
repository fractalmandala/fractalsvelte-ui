# Tree demos

Every entry is one `PreviewStage` on `/components/tree`, tagged `demo="<id>"`.

- `basic` — single-select directory tree with roving focus, arrow-key expand and collapse, and a live value readout.

```svelte
<script>
	import { Tree } from '@fractaldesign/fractalsvelte-ui/tree';

	let value = $state('src/lib');
	let expanded = $state(['src']);
</script>

<Tree.Root bind:value bind:expanded label="Project files" selectOnFocus>
	<Tree.Item value="src" label="src">
		<Tree.Item value="src/lib" label="lib" />
		<Tree.Item value="src/routes" label="routes" />
	</Tree.Item>
	<Tree.Item value="package.json" label="package.json" />
</Tree.Root>
```

- `multiple` — multi-select tree using Ctrl or Cmd click, Shift click range select and Ctrl+A.

```svelte
<script>
	import { Tree } from '@fractaldesign/fractalsvelte-ui/tree';

	let value = $state(['src/lib']);
</script>

<Tree.Root type="multiple" bind:value expanded={['src']} label="Dependency tree">
	<Tree.Item value="src" label="src">
		<Tree.Item value="src/lib" label="lib" />
		<Tree.Item value="src/routes" label="routes" />
	</Tree.Item>
</Tree.Root>
```

- `indent-rungs` — the same four-level tree rendered at each `pl-*` indent rung side by side.

```svelte
<script>
	import { Tree } from '@fractaldesign/fractalsvelte-ui/tree';
</script>

<Tree.Root indent="pl-xs" expanded={['src']} label="Compact indent">
	<Tree.Item value="src" label="src">
		<Tree.Item value="src/lib" label="lib" />
	</Tree.Item>
</Tree.Root>

<Tree.Root indent="pl-lg" expanded={['src']} label="Wide indent">
	<Tree.Item value="src" label="src">
		<Tree.Item value="src/lib" label="lib" />
	</Tree.Item>
</Tree.Root>
```

- `rows-and-icons` — `leading` and `trailing` slots for folder and file glyphs, counts and branch badges.

```svelte
<script>
	import { Tree } from '@fractaldesign/fractalsvelte-ui/tree';
</script>

<Tree.Root label="Annotated tree" expanded={['src']}>
	<Tree.Item value="src" label="src">
		{#snippet trailing(state)}
			<span>{state.branch ? 'folder' : 'file'}</span>
		{/snippet}
		<Tree.Item value="src/lib" label="lib" />
	</Tree.Item>
</Tree.Root>
```

- `states` — disabled tree, disabled node, `defaultExpanded` seeding and the `Tree.Empty` row.

```svelte
<script>
	import { Tree } from '@fractaldesign/fractalsvelte-ui/tree';
</script>

<Tree.Root disabled label="Locked tree">
	<Tree.Item value="a" label="Unreachable" />
</Tree.Root>

<Tree.Root label="Seeded tree">
	<Tree.Item value="a" label="Open branch" defaultExpanded>
		<Tree.Item value="a-1" label="Child one" />
	</Tree.Item>
	<Tree.Item value="b" label="Locked branch" disabled />
</Tree.Root>

<Tree.Root label="Empty tree">
	<Tree.Empty text="This workspace has no files yet." />
</Tree.Root>
```
