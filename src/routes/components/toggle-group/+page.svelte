<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBold, luItalic, luUnderline } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { ToggleGroup } from '@fractaldesign/fractalsvelte-ui/toggle-group';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/toggle-group/api.md?raw';
	import comments from '../../../lib/components/toggle-group/comments.md?raw';
	import demos from '../../../lib/components/toggle-group/demos.md?raw';

	const FORMAT_OPTIONS = ['bold', 'italic', 'underline'] as const;

	let alignment = $state('left');
	let formats = $state<string[]>(['bold']);
	let horizontalAlign = $state('left');
	let verticalAlign = $state('center');
</script>

<header class="page-header">
	<h1 class="page-title">Toggle Group</h1>
	<p class="page-desc text-secondary">
		Coordinated toggle buttons supporting single or multiple active choices.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="single"
		demos={demos}
		title="Single Selection"
		description="Setting type='single' enforces at most one active button at a time."
		align="top"
	>
		<div class="box gap-md xcenter">
			<ToggleGroup.Root type="single" bind:value={alignment}>
				<ToggleGroup.Item value="left" size="h-bs">Left</ToggleGroup.Item>
				<ToggleGroup.Item value="center" size="h-bs">Center</ToggleGroup.Item>
				<ToggleGroup.Item value="right" size="h-bs">Right</ToggleGroup.Item>
			</ToggleGroup.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Selected:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{alignment || 'None'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Selection"
		description="Setting type='multiple' shares a string[] selection across buttons and actions."
		align="top"
	>
		<div class="box gap-md xcenter">
			<ToggleGroup.Root type="multiple" bind:value={formats}>
				<ToggleGroup.Item value="bold" size="h-bs">
					<Icon icon={luBold} size={14} />
					<span>Bold</span>
				</ToggleGroup.Item>
				<ToggleGroup.Item value="italic" size="h-bs">
					<Icon icon={luItalic} size={14} />
					<span>Italic</span>
				</ToggleGroup.Item>
				<ToggleGroup.Item value="underline" size="h-bs">
					<Icon icon={luUnderline} size={14} />
					<span>Underline</span>
				</ToggleGroup.Item>
			</ToggleGroup.Root>

			<div class="row wrap xcenter ycenter gap-sm">
				<Button.Root
					size="h-bs"
					variant="outline"
					onclick={() => (formats = [...FORMAT_OPTIONS])}
				>
					Select All
				</Button.Root>
				<Button.Root size="h-bs" variant="outline" onclick={() => (formats = [])}>
					Clear
				</Button.Root>
			</div>

			<div class="row wrap xcenter ycenter gap-sm text-sm text-secondary">
				<span>Active:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="neutral">
					{formats.length > 0 ? formats.join(', ') : 'None'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Horizontal and vertical toggle groups shown side by side."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Horizontal ({horizontalAlign})</div>
				<ToggleGroup.Root type="single" bind:value={horizontalAlign} orientation="horizontal">
					<ToggleGroup.Item value="left" size="h-bs">Left</ToggleGroup.Item>
					<ToggleGroup.Item value="center" size="h-bs">Center</ToggleGroup.Item>
					<ToggleGroup.Item value="right" size="h-bs">Right</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Vertical ({verticalAlign})</div>
				<ToggleGroup.Root type="single" bind:value={verticalAlign} orientation="vertical">
					<ToggleGroup.Item value="top" size="h-bs">Top</ToggleGroup.Item>
					<ToggleGroup.Item value="center" size="h-bs">Center</ToggleGroup.Item>
					<ToggleGroup.Item value="bottom" size="h-bs">Bottom</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Disabling the whole toggle group compared with disabling a single item."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Whole Group Disabled</div>
				<ToggleGroup.Root type="single" value="center" disabled>
					<ToggleGroup.Item value="left" size="h-bs">Left</ToggleGroup.Item>
					<ToggleGroup.Item value="center" size="h-bs">Center</ToggleGroup.Item>
					<ToggleGroup.Item value="right" size="h-bs">Right</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>

			<div class="box gap-sm xcenter">
				<div class="text-xs text-muted tt-u weight-600">Single Item Disabled</div>
				<ToggleGroup.Root type="single" value="left">
					<ToggleGroup.Item value="left" size="h-bs">Left</ToggleGroup.Item>
					<ToggleGroup.Item value="center" size="h-bs" disabled>Center</ToggleGroup.Item>
					<ToggleGroup.Item value="right" size="h-bs">Right</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
