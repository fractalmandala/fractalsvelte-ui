<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronsUpDown } from '@fractaldesign/icons/lucide';
	import { Collapsible } from '@fractaldesign/fractalsvelte-ui/collapsible';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/collapsible/api.md?raw';
	import comments from '../../../lib/components/collapsible/comments.md?raw';
	import demos from '../../../lib/components/collapsible/demos.md?raw';

	let open = $state(false);
	let disabled = $state(false);
</script>

{#snippet metadataPanel()}
	<div class="row xbetween gap-sm">
		<span class="text-primary weight-500">Package</span>
		<span>@fractaldesign/fractalsvelte-ui</span>
	</div>
	<div class="row xbetween gap-sm">
		<span class="text-primary weight-500">Styling</span>
		<span>@fractaldesign/fractalstyler</span>
	</div>
	<div class="row xbetween gap-sm">
		<span class="text-primary weight-500">License</span>
		<span>MIT</span>
	</div>
{/snippet}

<header class="page-header">
	<h1 class="page-title">Collapsible</h1>
	<p class="page-desc text-secondary">
		Interactive trigger and expandable content region for optional details.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="interactive"
		demos={demos}
		title="Interactive Collapsible"
		description="Click the trigger button or toggle Open and Disabled controls above."
		align="top"
		stageHeight="xs"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm pointer">
				<input type="checkbox" bind:checked={open} />
				<span class="text-sm text-secondary">Open</span>
			</label>

			<label class="row ycenter gap-sm pointer">
				<input type="checkbox" bind:checked={disabled} />
				<span class="text-sm text-secondary">Disabled</span>
			</label>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>State:</span>
				<span
					class="px-sm py-xs round text-xs weight-500"
					data-tone={open ? 'success' : 'neutral'}
				>
					{open ? 'Open' : 'Closed'}
				</span>
			</div>
		{/snippet}

		<div class="box gap-md wfull width-md">
			<Collapsible.Root bind:open {disabled}>
				<div class="row ycenter">
					<Collapsible.Trigger variant="outline">
						<span>Release metadata</span>
						<Icon icon={luChevronsUpDown} size={14} />
					</Collapsible.Trigger>
				</div>

				<Collapsible.Content>
					{@render metadataPanel()}
				</Collapsible.Content>
			</Collapsible.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Disabled collapsible shown locked both closed and open."
		align="top"
		stageHeight="xs"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-sm width-xs">
				<div class="text-xs text-muted tt-u weight-600">Disabled Closed</div>
				<Collapsible.Root open={false} disabled>
					<div class="row ycenter">
						<Collapsible.Trigger variant="outline">
							<span>Release metadata</span>
							<Icon icon={luChevronsUpDown} size={14} />
						</Collapsible.Trigger>
					</div>
					<Collapsible.Content>
						{@render metadataPanel()}
					</Collapsible.Content>
				</Collapsible.Root>
			</div>

			<div class="box gap-sm width-sm">
				<div class="text-xs text-muted tt-u weight-600">Disabled Open</div>
				<Collapsible.Root open={true} disabled>
					<div class="row ycenter">
						<Collapsible.Trigger variant="outline">
							<span>Release metadata</span>
							<Icon icon={luChevronsUpDown} size={14} />
						</Collapsible.Trigger>
					</div>
					<Collapsible.Content>
						{@render metadataPanel()}
					</Collapsible.Content>
				</Collapsible.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
