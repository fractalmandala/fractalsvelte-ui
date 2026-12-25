<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
	import { SIZES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/separator/api.md?raw';
	import comments from '../../../lib/components/separator/comments.md?raw';
	import demos from '../../../lib/components/separator/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Separator</h1>
	<p class="page-desc text-secondary">
		Visual divider for splitting stacked sections horizontally or toolbar items vertically.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Horizontal section divider and vertical inline divider shown side by side."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl wfull">
			<div class="box gap-md width-sm">
				<div class="text-md weight-500 text-primary">Horizontal Section A</div>
				<Separator.Root orientation="horizontal" />
				<div class="text-md text-secondary">Horizontal Section B</div>
			</div>

			<div class="row ycenter gap-md">
				<span class="text-md text-primary">Left</span>
				<Separator.Root orientation="vertical" size="h-bs" />
				<span class="text-md text-primary">Center</span>
				<Separator.Root orientation="vertical" size="h-bs" />
				<span class="text-md text-primary">Right</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="vertical-sizes"
		demos={demos}
		title="Vertical Sizes"
		description="All height steps applied to vertical separators from h-xs to h-3xl."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each SIZES as size (size)}
				<div class="row ycenter gap-sm">
					<Separator.Root orientation="vertical" {size} />
					<span class="text-xs font-mono text-secondary">{size}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="section-and-toolbar"
		demos={demos}
		title="Section & Toolbar Example"
		description="Combine a horizontal section divider with a vertical divider inside a compact toolbar."
		align="top"
	>
		<div class="box gap-md width-md">
			<div class="box gap-sm">
				<div class="text-md weight-500 text-primary">Workspace Profile</div>
				<div class="text-sm text-secondary">Manage package metadata and release channels.</div>
			</div>

			<Separator.Root />

			<div class="row ycenter gap-sm">
				<Button.Root size="h-bs" variant="ghost">Cut</Button.Root>
				<Button.Root size="h-bs" variant="ghost">Copy</Button.Root>
				<Separator.Root orientation="vertical" size="h-md" />
				<Button.Root size="h-bs" variant="ghost">Paste</Button.Root>
				<Button.Root size="h-bs" variant="outline">Share</Button.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
