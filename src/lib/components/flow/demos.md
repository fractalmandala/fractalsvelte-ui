# Flow demos

Every entry is one `PreviewStage` on `/components/flow`, tagged `demo="<id>"`.

- `auto-placed` — three nodes in a two-column grid, edges resolved between node ids, and a live selection readout.

```svelte
<script>
	import { Flow } from '@fractaldesign/fractalsvelte-ui/flow';

	let selected = $state('deploy');
</script>

<Flow.Root bind:selected columns={2} gap="gap-lg" label="Build pipeline">
	<Flow.Node id="source" label="Postgres" description="public.events" status="success" />
	<Flow.Node id="transform" label="dbt models" description="42 nodes" status="info" />
	<Flow.Node id="deploy" label="Deploy" description="production" status="warning" />
	<Flow.Edge source="source" target="transform" tone="neutral" marker="end" />
	<Flow.Edge source="transform" target="deploy" tone="neutral" marker="end" />
</Flow.Root>
```

- `placed` — nodes given explicit `x` and `y` canvas coordinates, so the graph keeps an authored shape.

```svelte
<script>
	import { Flow } from '@fractaldesign/fractalsvelte-ui/flow';
</script>

<Flow.Root columns={1} height="h-3xl" label="Edge topology">
	<Flow.Node id="edge" label="Edge gateway" status="info" x={12} y={8} />
	<Flow.Node id="origin" label="Origin cache" status="success" x={188} y={8} />
	<Flow.Node id="audit" label="Audit log" status="neutral" x={188} y={112} />
	<Flow.Edge source="edge" target="origin" tone="info" marker="both" />
	<Flow.Edge source="origin" target="audit" tone="warning" sourceSide="bottom" targetSide="right" />
</Flow.Root>
```

- `ports` — `Flow.Handle` ports with edges attached to handle ids, plus a dashed labelled edge and end caps.

```svelte
<script>
	import { Flow } from '@fractaldesign/fractalsvelte-ui/flow';
</script>

<Flow.Root columns={1} label="Webhook fan out">
	<Flow.Node id="hook" label="Webhook ingest" description="3 consumers">
		<Flow.Handle side="right" label="Out" />
	</Flow.Node>
	<Flow.Node id="mail" label="Email worker" status="info">
		<Flow.Handle side="left" id="mail:in" />
		<Flow.Handle side="right" id="mail:out" connected={false} />
	</Flow.Node>
	<Flow.Edge source="hook:right" target="mail:in" tone="info" marker="end" />
	<Flow.Edge source="mail:out" target="hook:right" stroke="dashed" tone="danger" label="exhausted" pulse />
</Flow.Root>
```

- `viewport` — `Flow.Controls` cluster with zoom, fit and reset, drag-to-pan and multi-select with Cmd or Ctrl click.

```svelte
<script>
	import { Flow } from '@fractaldesign/fractalsvelte-ui/flow';

	let selected = $state(['api']);
	let zoom = $state(1);
</script>

<Flow.Root bind:selected bind:zoom type="multiple" minZoom={0.5} maxZoom={2} label="Service map">
	{#snippet controls()}
		<Flow.Controls place="bottom-right" showZoom />
	{/snippet}
	<Flow.Node id="api" label="API" description="gateway" status="info" />
	<Flow.Node id="auth" label="Auth" description="tokens" status="success" />
	<Flow.Edge source="api" target="auth" tone="info" marker="end" />
</Flow.Root>
```
