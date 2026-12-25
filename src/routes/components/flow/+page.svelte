<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luDatabase, luGitBranch, luPlay } from '@fractaldesign/icons/lucide';
	import { Flow } from '@fractaldesign/fractalsvelte-ui/flow';
	import api from '../../../lib/components/flow/api.md?raw';
	import comments from '../../../lib/components/flow/comments.md?raw';
	import demos from '../../../lib/components/flow/demos.md?raw';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';

	let autoSelected = $state('deploy');
	let portSelected = $state('');
	let canvasSelected = $state<string[]>(['api']);
	let canvasZoom = $state(1);

	const PIPELINE = [
		{ id: 'source', label: 'Postgres', detail: 'public.events', icon: luDatabase, status: 'success' },
		{ id: 'transform', label: 'dbt models', detail: '42 nodes', icon: luGitBranch, status: 'info' },
		{ id: 'deploy', label: 'Deploy', detail: 'production', icon: luPlay, status: 'warning' }
	] as const;

	const EDGES = [
		{ source: 'source', target: 'transform', label: 'raw' },
		{ source: 'transform', target: 'deploy', label: 'marts' }
	];
</script>

<header class="page-header">
	<h1 class="page-title">Flow</h1>
	<p class="page-desc text-secondary">
		Node graph built from positioned elements only: measured boxes and ports, rotated connectors,
		draggable nodes, and a pan / zoom viewport with controls.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="auto-placed"
		demos={demos}
		title="Auto Placed"
		description="Nodes laid out by the grid plane, edges resolved between node ids, selection bound live."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Flow.Root bind:selected={autoSelected} columns={2} gap="gap-lg" label="Build pipeline">
				{#each PIPELINE as step (step.id)}
					<Flow.Node id={step.id} label={step.label} description={step.detail} status={step.status}>
						{#snippet leading()}
							<span class="text-secondary">
								<Icon icon={step.icon} size={14} />
							</span>
						{/snippet}
					</Flow.Node>
				{/each}
				{#each EDGES as edge (edge.source)}
					<Flow.Edge source={edge.source} target={edge.target} tone="neutral" marker="end" />
				{/each}
			</Flow.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>selected node:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{autoSelected || 'none'}
				</span>
				<span>edges:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{EDGES.length}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="placed"
		demos={demos}
		title="Authored Coordinates"
		description="Passing x and y pins each card on the canvas, so the diagram keeps a hand-drawn shape. Drag any card and the connectors re-measure."
		align="top"
	>
		<Flow.Root columns={1} gap="gap-md" height="h-3xl" label="Edge topology" class="wfull">
			<Flow.Node
				id="edge"
				label="Edge gateway"
				description="12 regions"
				status="info"
				x={12}
				y={8}
			/>
			<Flow.Node
				id="origin"
				label="Origin cache"
				description="hit rate 94%"
				status="success"
				x={188}
				y={8}
			/>
			<Flow.Node
				id="app"
				label="App servers"
				description="auto scaled"
				status="warning"
				x={364}
				y={8}
			/>
			<Flow.Node
				id="audit"
				label="Audit log"
				description="append only"
				status="neutral"
				x={188}
				y={112}
			/>
			<Flow.Edge source="edge" target="origin" tone="info" marker="both" />
			<Flow.Edge source="origin" target="app" tone="success" marker="end" />
			<Flow.Edge source="app" target="audit" tone="warning" sourceSide="bottom" targetSide="right" />
		</Flow.Root>
	</PreviewStage>

	<PreviewStage
		demo="ports"
		demos={demos}
		title="Handles And Ports"
		description="Edges address handle ids instead of nodes, so a fan out leaves one port and returns through another. One edge is dashed and labelled."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Flow.Root
				bind:selected={portSelected}
				type="single"
				columns={1}
				gap="gap-lg"
				draggable={false}
				pannable={false}
				zoomable={false}
				label="Webhook fan out"
			>
				<Flow.Node id="hook" label="Webhook ingest" description="3 consumers">
					<Flow.Handle side="right" label="Out" />
				</Flow.Node>
				<Flow.Node id="mail" label="Email worker" status="info">
					<Flow.Handle side="left" id="mail:in" />
					<Flow.Handle side="right" id="mail:out" connected={false} />
				</Flow.Node>
				<Flow.Node id="queue" label="Queue drain" status="success">
					<Flow.Handle side="left" id="queue:in" />
				</Flow.Node>
				<Flow.Node id="dead" label="Dead letter" description="retry in 5m" status="danger">
					<Flow.Handle side="left" id="dead:in" />
				</Flow.Node>
				<Flow.Edge source="hook:right" target="mail:in" tone="info" marker="end" />
				<Flow.Edge source="hook:right" target="queue:in" tone="success" marker="end" />
				<Flow.Edge
					source="mail:out"
					target="dead:in"
					stroke="dashed"
					tone="danger"
					label="exhausted"
					pulse
				/>
			</Flow.Root>
			<p class="text-sm text-secondary">
				Focused node:
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{portSelected || 'none'}
				</span>
			</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="viewport"
		demos={demos}
		title="Viewport Controls"
		description="Zoom, fit and reset in a pinned cluster. Drag the background to pan, Cmd or Ctrl click to add nodes to the selection, plus minus zero and f on the keyboard."
		align="top"
	>
		<Flow.Root
			bind:selected={canvasSelected}
			bind:zoom={canvasZoom}
			type="multiple"
			columns={3}
			gap="gap-md"
			height="h-3xl"
			minZoom={0.5}
			maxZoom={2}
			label="Service map"
		>
			{#snippet controls()}
				<Flow.Controls place="bottom-right" showZoom />
			{/snippet}
			<Flow.Node id="api" label="API" description="gateway" status="info">
				<Flow.Handle side="right" />
			</Flow.Node>
			<Flow.Node id="auth" label="Auth" description="tokens" status="success">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="search" label="Search" description="index" status="neutral">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="billing" label="Billing" description="invoices" status="warning">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="mail" label="Mail" description="digests" status="neutral">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="cron" label="Cron" description="nightly" status="danger">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="cdn" label="CDN" description="static" status="info">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="vault" label="Vault" description="secrets" status="success">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Node id="trace" label="Tracing" description="spans" status="neutral">
				<Flow.Handle side="left" />
			</Flow.Node>
			<Flow.Edge source="api" target="auth" tone="info" marker="end" />
			<Flow.Edge source="api" target="billing" tone="warning" marker="end" />
			<Flow.Edge source="api" target="search" tone="neutral" />
			<Flow.Edge source="cron" target="mail" tone="danger" stroke="dashed" label="batch" />
			<Flow.Edge source="cdn" target="vault" tone="success" marker="start" />
		</Flow.Root>
		<div class="row wrap ycenter gap-sm text-sm text-secondary">
			<span>zoom:</span>
			<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
				{Math.round(canvasZoom * 100)}%
			</span>
			<span>selection:</span>
			<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
				{canvasSelected.join(', ') || 'none'}
			</span>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
