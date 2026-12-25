# Resizable Demos

Every entry is one `PreviewStage` on `/components/resizable`, tagged `demo="<id>"`.

- `two-pane` — horizontal split of two panes dragged apart by the grip handle.

```svelte
<script>
	import { Resizable } from '@fractaldesign/fractalsvelte-ui/resizable';
</script>

<div class="wfull h-xl border modern overflow-hidden">
	<Resizable.Root>
		<Resizable.Panel class="box pad-md bg-surface">
			<span class="text-sm weight-500 text-primary">Left pane</span>
		</Resizable.Panel>
		<Resizable.Handle />
		<Resizable.Panel class="box pad-md bg-panel">
			<span class="text-sm weight-500 text-primary">Right pane</span>
		</Resizable.Panel>
	</Resizable.Root>
</div>
```

- `three-pane` — three panes with per-pane default, min and max shares.

```svelte
<script>
	import { Resizable } from '@fractaldesign/fractalsvelte-ui/resizable';
</script>

<div class="wfull h-xl border modern overflow-hidden">
	<Resizable.Root>
		<Resizable.Panel defaultSize={20} minSize={12} maxSize={30} class="box pad-sm bg-panel">
			Sidebar
		</Resizable.Panel>
		<Resizable.Handle />
		<Resizable.Panel defaultSize={55} minSize={40} maxSize={60} class="box pad-sm bg-surface">
			Editor
		</Resizable.Panel>
		<Resizable.Handle />
		<Resizable.Panel class="box pad-sm bg-panel">Inspector</Resizable.Panel>
	</Resizable.Root>
</div>
```

- `vertical-stack` — stacked panes resized vertically by drag or arrow keys.

```svelte
<script>
	import { Resizable } from '@fractaldesign/fractalsvelte-ui/resizable';
</script>

<div class="wfull h-2xl border modern overflow-hidden">
	<Resizable.Root orientation="vertical">
		<Resizable.Panel defaultSize={65} class="box pad-md bg-surface">Preview</Resizable.Panel>
		<Resizable.Handle />
		<Resizable.Panel defaultSize={35} minSize={20} class="box pad-md bg-panel">Console</Resizable.Panel>
	</Resizable.Root>
</div>
```

- `sizes-readout` — bound `sizes` array echoed live in a numeric readout and event log.

```svelte
<script>
	import { Resizable } from '@fractaldesign/fractalsvelte-ui/resizable';

	let sizes = $state([]);
	let logs = $state([]);
</script>

<Resizable.Root bind:sizes onResize={(next) => (logs = [next.join(' / '), ...logs.slice(0, 4)])}>
	<Resizable.Panel class="box pad-sm bg-surface" />
	<Resizable.Handle />
	<Resizable.Panel class="box pad-sm bg-panel" />
</Resizable.Root>

<p>{sizes.map((v) => `${Math.round(v)}%`).join(' / ')}</p>
```
