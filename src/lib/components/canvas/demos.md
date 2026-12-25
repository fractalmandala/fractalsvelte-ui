# Canvas demos

Each entry is one `PreviewStage` on `/components/canvas`, tagged `demo="<id>"`.

- `drawing` — a plain pen board with an undo/clear/download toolbar.

```svelte
<script>
	import { Canvas } from '@fractaldesign/fractalsvelte-ui/canvas';
</script>

<Canvas.Root>
	<Canvas.Surface frame="16-9" />
	<Canvas.Toolbar align="end">
		<Canvas.ActionButton action="undo" />
		<Canvas.ActionButton action="redo" />
		<Canvas.ActionButton action="clear" />
		<Canvas.ActionButton action="download" />
	</Canvas.Toolbar>
</Canvas.Root>
```

- `tools` — pen and eraser tool buttons with a stroke-width slider and color swatches.

```svelte
<script>
	import { Canvas } from '@fractaldesign/fractalsvelte-ui/canvas';
	let tool = $state('pen');
</script>

<Canvas.Root bind:tool strokeWidth={2} color="text-primary">
	<Canvas.Surface frame="16-9" />
	<Canvas.Toolbar>
		<Canvas.ToolButton tool="pen" />
		<Canvas.ToolButton tool="eraser" />
	</Canvas.Toolbar>
</Canvas.Root>
```

- `frames` — the same board framed square, portrait, and wide.

```svelte
<script>
	import { Canvas } from '@fractaldesign/fractalsvelte-ui/canvas';
</script>

<Canvas.Root>
	<Canvas.Surface frame="1-1" />
</Canvas.Root>
<Canvas.Root>
	<Canvas.Surface frame="3-4" />
</Canvas.Root>
<Canvas.Root>
	<Canvas.Surface frame="16-9" />
</Canvas.Root>
```

- `actions` — every history action exposed plus a controlled stroke read-out and a disabled toggle.

```svelte
<script>
	import { Canvas } from '@fractaldesign/fractalsvelte-ui/canvas';
	let count = $state(0);
</script>

<Canvas.Root bind:strokeCount={count} disabled>
	<Canvas.Surface frame="4-3" cursor="move" />
	<Canvas.Toolbar align="center">
		<Canvas.ActionButton action="undo" />
		<Canvas.ActionButton action="redo" />
		<Canvas.ActionButton action="clear" />
		<Canvas.ActionButton action="download" fileName="sketch.png" />
	</Canvas.Toolbar>
</Canvas.Root>
<p>Strokes: {count}</p>
```
