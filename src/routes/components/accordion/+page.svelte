<script lang="ts">
	import { Accordion } from '@fractaldesign/fractalsvelte-ui/accordion';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/accordion/api.md?raw';
	import comments from '../../../lib/components/accordion/comments.md?raw';
	import demos from '../../../lib/components/accordion/demos.md?raw';

	const ITEMS = [
		{
			value: 'overview',
			title: 'What does fractalsvelte-ui provide?',
			body: 'Styled Svelte 5 compound components powered by Bits UI behavior and Fractalstyler classes.'
		},
		{
			value: 'styling',
			title: 'Does it ship custom stylesheets?',
			body: 'No. Everything styles through @fractaldesign/fractalstyler with zero emitted CSS files.'
		},
		{
			value: 'keyboard',
			title: 'How does keyboard navigation work?',
			body: 'Arrow keys move between headers while Enter or Space toggles panels cleanly.'
		}
	] as const;

	let singleValue = $state('overview');
	let multiValues = $state<string[]>(['overview']);
	let disabledValue = $state('overview');
	let disableWholeGroup = $state(false);
</script>

{#snippet accordionItems(disabledValueMatch?: string)}
	{#each ITEMS as item, index (item.value)}
		<Accordion.Item
			value={item.value}
			disabled={disabledValueMatch === item.value}
			class={index === ITEMS.length - 1 ? 'border-none' : undefined}
		>
			<Accordion.Header>
				<Accordion.Trigger>{item.title}</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Content>
				<p>{item.body}</p>
			</Accordion.Content>
		</Accordion.Item>
	{/each}
{/snippet}

<header class="page-header">
	<h1 class="page-title">Accordion</h1>
	<p class="page-desc text-secondary">
		Vertically stacked expandable sections supporting single or multiple open panels.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="single"
		demos={demos}
		title="Single Open"
		description="Setting type='single' keeps at most one panel expanded at a time."
		align="top"
		stageHeight="sm"
	>
		{#snippet controls()}
			<div class="wfull row wrap ycenter gap-sm text-sm text-secondary">
				<span>Open:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{singleValue || 'None'}
				</span>
			</div>
		{/snippet}

		<div class="wfull width-md border mincurved bg-panel overflow-hidden">
			<Accordion.Root type="single" bind:value={singleValue}>
				{@render accordionItems()}
			</Accordion.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Open"
		description="Setting type='multiple' allows several sections to stay expanded together."
		align="top"
		stageHeight="sm"
	>
		{#snippet controls()}
			<div class="row wrap ycenter gap-sm">
				<Button.Root
					size="h-bs"
					variant="outline"
					onclick={() => (multiValues = ITEMS.map((item) => item.value))}
				>
					Expand All
				</Button.Root>
				<Button.Root size="h-bs" variant="outline" onclick={() => (multiValues = [])}>
					Collapse All
				</Button.Root>
			</div>

			<div class="wfull row wrap ycenter gap-sm text-sm text-secondary">
				<span>Open:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{multiValues.length > 0 ? multiValues.join(', ') : 'None'}
				</span>
			</div>
		{/snippet}

		<div class="wfull width-md border mincurved bg-panel overflow-hidden">
			<Accordion.Root type="multiple" bind:value={multiValues}>
				{@render accordionItems()}
			</Accordion.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Second item is individually disabled, and the toggle locks the entire accordion."
		align="top"
		stageHeight="sm"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm pointer">
				<input type="checkbox" bind:checked={disableWholeGroup} />
				<span class="text-sm text-secondary">Disable whole accordion</span>
			</label>
		{/snippet}

		<div class="wfull width-md border mincurved bg-panel overflow-hidden">
			<Accordion.Root type="single" bind:value={disabledValue} disabled={disableWholeGroup}>
				{@render accordionItems('styling')}
			</Accordion.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
