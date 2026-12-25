<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luLayoutGrid, luList, luTable } from '@fractaldesign/icons/lucide';
	import { SegmentedControl } from '@fractaldesign/fractalsvelte-ui/segmented-control';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/segmented-control/api.md?raw';
	import comments from '../../../lib/components/segmented-control/comments.md?raw';
	import demos from '../../../lib/components/segmented-control/demos.md?raw';

	let view = $state('list');
	let density = $state('h-md');
	let horizontalAlign = $state('left');
	let verticalSide = $state('top');
</script>

<header class="page-header">
	<h1 class="page-title">Segmented Control</h1>
	<p class="page-desc text-secondary">
		A single-choice track of mutually exclusive segments, composed from the toggle group.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Three labelled segments bound to a view state with a live readout."
		align="top"
	>
		<div class="box gap-md xcenter">
			<SegmentedControl.Root bind:value={view}>
				<SegmentedControl.Item value="list">
					<Icon icon={luList} size={14} />
					<span>List</span>
				</SegmentedControl.Item>
				<SegmentedControl.Item value="grid">
					<Icon icon={luLayoutGrid} size={14} />
					<span>Grid</span>
				</SegmentedControl.Item>
				<SegmentedControl.Item value="table">
					<Icon icon={luTable} size={14} />
					<span>Table</span>
				</SegmentedControl.Item>
			</SegmentedControl.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Active view:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">{view || 'None'}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="icon-segments"
		demos={demos}
		title="Icon-Only Segments"
		description="iconOnly square segments named through aria-label instead of visible text."
		align="top"
	>
		<div class="box gap-md xcenter">
			<SegmentedControl.Root bind:value={density}>
				<SegmentedControl.Item value="h-sm" iconOnly aria-label="Compact density">
					<Icon icon={luList} size={15} />
				</SegmentedControl.Item>
				<SegmentedControl.Item value="h-md" iconOnly aria-label="Default density">
					<Icon icon={luLayoutGrid} size={15} />
				</SegmentedControl.Item>
				<SegmentedControl.Item value="h-lg" iconOnly aria-label="Comfortable density">
					<Icon icon={luTable} size={15} />
				</SegmentedControl.Item>
			</SegmentedControl.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Density:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="neutral">{density}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Segments sized from h-sm to h-lg inside the same track."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">h-sm</div>
				<SegmentedControl.Root value="a">
					<SegmentedControl.Item value="a" size="h-sm">Alpha</SegmentedControl.Item>
					<SegmentedControl.Item value="b" size="h-sm">Beta</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">h-bs</div>
				<SegmentedControl.Root value="a">
					<SegmentedControl.Item value="a">Alpha</SegmentedControl.Item>
					<SegmentedControl.Item value="b">Beta</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">h-lg</div>
				<SegmentedControl.Root value="a">
					<SegmentedControl.Item value="a" size="h-lg" textSize="text-md">Alpha</SegmentedControl.Item>
					<SegmentedControl.Item value="b" size="h-lg" textSize="text-md">Beta</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="vertical"
		demos={demos}
		title="Vertical"
		description="orientation='vertical' stacks segments and moves arrow navigation to the block axis."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Horizontal ({horizontalAlign})</div>
				<SegmentedControl.Root bind:value={horizontalAlign}>
					<SegmentedControl.Item value="left">Left</SegmentedControl.Item>
					<SegmentedControl.Item value="center">Center</SegmentedControl.Item>
					<SegmentedControl.Item value="right">Right</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Vertical ({verticalSide})</div>
				<SegmentedControl.Root bind:value={verticalSide} orientation="vertical">
					<SegmentedControl.Item value="top">Top</SegmentedControl.Item>
					<SegmentedControl.Item value="middle">Middle</SegmentedControl.Item>
					<SegmentedControl.Item value="bottom">Bottom</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Disabling the whole control compared with disabling a single segment."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Whole Control Disabled</div>
				<SegmentedControl.Root value="monthly" disabled>
					<SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
					<SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
					<SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Single Segment Disabled</div>
				<SegmentedControl.Root value="weekly">
					<SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
					<SegmentedControl.Item value="monthly" disabled>Monthly</SegmentedControl.Item>
					<SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
				</SegmentedControl.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
