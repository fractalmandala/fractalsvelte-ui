# Toolbar demos

Every entry is one `PreviewStage` on `/components/toolbar`, tagged `demo="<id>"`.

- `editor-bar` — rich formatting toolbar with multiple/single toggle groups, standalone action buttons, separators, and a trailing link.

```svelte
<script>
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
	import { Toolbar } from '@fractaldesign/fractalsvelte-ui/toolbar';

	let formats = $state(['bold']);
	let alignment = $state('left');
</script>

<Toolbar.Root>
	<Toolbar.Group type="multiple" bind:value={formats}>
		<Toolbar.GroupItem value="bold">Bold</Toolbar.GroupItem>
		<Toolbar.GroupItem value="italic">Italic</Toolbar.GroupItem>
	</Toolbar.Group>
	<Separator.Root orientation="vertical" size="h-md" />
	<Toolbar.Group type="single" bind:value={alignment}>
		<Toolbar.GroupItem value="left">Left</Toolbar.GroupItem>
		<Toolbar.GroupItem value="center">Center</Toolbar.GroupItem>
	</Toolbar.Group>
	<Separator.Root orientation="vertical" size="h-md" />
	<Toolbar.Button>Undo</Toolbar.Button>
	<Toolbar.Link href="#shortcuts">Shortcuts</Toolbar.Link>
</Toolbar.Root>
```

- `orientations` — horizontal and vertical roving-focus toolbars displayed side by side.

```svelte
<script>
	import { Toolbar } from '@fractaldesign/fractalsvelte-ui/toolbar';
</script>

<Toolbar.Root orientation="horizontal">
	<Toolbar.Button>Bold</Toolbar.Button>
	<Toolbar.Button>Italic</Toolbar.Button>
</Toolbar.Root>

<Toolbar.Root orientation="vertical">
	<Toolbar.Button>Start</Toolbar.Button>
	<Toolbar.Button>Center</Toolbar.Button>
</Toolbar.Root>
```

- `surfaces` — elevated, outlined, vacant, paneled, and glass toolbar surfaces.

```svelte
<script>
	import { Toolbar } from '@fractaldesign/fractalsvelte-ui/toolbar';
</script>

<Toolbar.Root surface="elevated"><Toolbar.Button>Cut</Toolbar.Button></Toolbar.Root>
<Toolbar.Root surface="outlined"><Toolbar.Button>Copy</Toolbar.Button></Toolbar.Root>
<Toolbar.Root surface="vacant"><Toolbar.Button>Paste</Toolbar.Button></Toolbar.Root>
<Toolbar.Root surface="paneled"><Toolbar.Button>Copy</Toolbar.Button></Toolbar.Root>
<Toolbar.Root surface="glass"><Toolbar.Button>Paste</Toolbar.Button></Toolbar.Root>
```

- `disabled` — enabled toolbar contrasted with a disabled toolbar and disabled individual controls.

```svelte
<script>
	import { Toolbar } from '@fractaldesign/fractalsvelte-ui/toolbar';
</script>

<Toolbar.Root>
	<Toolbar.Button>Undo</Toolbar.Button>
	<Toolbar.Button disabled>Redo</Toolbar.Button>
</Toolbar.Root>

<Toolbar.Root>
	<Toolbar.Group type="single" disabled>
		<Toolbar.GroupItem value="bold">Bold</Toolbar.GroupItem>
	</Toolbar.Group>
</Toolbar.Root>
```
