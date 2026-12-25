<script lang="ts">
	import { Resizable } from '@fractaldesign/fractalsvelte-ui/resizable';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/resizable/api.md?raw';
	import comments from '../../../lib/components/resizable/comments.md?raw';
	import demos from '../../../lib/components/resizable/demos.md?raw';

	let boundSizes = $state<number[]>([]);
	let logs = $state<string[]>([]);

	function logSizes(next: number[]): void {
		const line = `sizes: ${next.map((v) => Math.round(v)).join(' / ')}`;
		logs = [line, ...logs].slice(0, 5);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Resizable</h1>
	<p class="page-desc text-secondary">
		Percentage split panes resized by pointer drag, arrow keys, Home/End and double-click reset.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="two-pane"
		demos={demos}
		title="Two Panes"
		description="Drag the grip handle sideways or focus it and press the arrow keys."
		align="top"
	>
		<div class="wfull h-xl border modern overflow-hidden">
			<Resizable.Root>
				<Resizable.Panel class="box pad-md gap-xs bg-surface">
					<span class="text-sm weight-500 text-primary">Left pane</span>
					<p class="text-xs text-secondary">
						Sized through the <span class="font-mono">--size</span> attachment, never inline
						styles.
					</p>
				</Resizable.Panel>
				<Resizable.Handle />
				<Resizable.Panel class="box pad-md gap-xs bg-panel">
					<span class="text-sm weight-500 text-primary">Right pane</span>
					<p class="text-xs text-secondary">Double-click the handle to restore the split.</p>
				</Resizable.Panel>
			</Resizable.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="three-pane"
		demos={demos}
		title="Three Panes, Min & Max"
		description="Sidebar capped at 30 percent, centre clamped to a 40–60 window."
		align="top"
	>
		<div class="wfull h-xl border modern overflow-hidden">
			<Resizable.Root>
				<Resizable.Panel defaultSize={20} minSize={12} maxSize={30} minWidth="wmin-sm" class="box pad-sm bg-panel">
					<span class="text-xs weight-500 text-secondary">Sidebar</span>
				</Resizable.Panel>
				<Resizable.Handle />
				<Resizable.Panel defaultSize={55} minSize={40} maxSize={60} class="box pad-sm bg-surface">
					<span class="text-xs weight-500 text-primary">Editor</span>
				</Resizable.Panel>
				<Resizable.Handle />
				<Resizable.Panel class="box pad-sm bg-panel">
					<span class="text-xs weight-500 text-secondary">Inspector</span>
				</Resizable.Panel>
			</Resizable.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="vertical-stack"
		demos={demos}
		title="Vertical Stack"
		description="Stacked panes; the handle moves up and down with the arrow keys."
		align="top"
	>
		<div class="wfull h-2xl border modern overflow-hidden">
			<Resizable.Root orientation="vertical">
				<Resizable.Panel defaultSize={65} class="box pad-md gap-xs bg-surface">
					<span class="text-sm weight-500 text-primary">Preview</span>
					<p class="text-xs text-secondary">Top pane keeps the larger default share.</p>
				</Resizable.Panel>
				<Resizable.Handle />
				<Resizable.Panel defaultSize={35} minSize={20} class="box pad-md gap-xs bg-panel">
					<span class="text-sm weight-500 text-primary">Console</span>
				</Resizable.Panel>
			</Resizable.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-readout"
		demos={demos}
		title="Bound Sizes & Events"
		description="The bindable sizes array and onResize callback track every user change."
		align="top"
	>
		<div class="box gap-md wfull">
			<div class="wfull h-lg border modern overflow-hidden">
				<Resizable.Root bind:sizes={boundSizes} onResize={logSizes}>
					<Resizable.Panel class="box pad-sm bg-surface" />
					<Resizable.Handle />
					<Resizable.Panel class="box pad-sm bg-panel" />
				</Resizable.Root>
			</div>
			<p class="text-xs font-mono text-secondary tabular-nums">
				{boundSizes.length > 0
					? boundSizes.map((v) => `${Math.round(v)}%`).join(' / ')
					: 'no layout yet'}
			</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
