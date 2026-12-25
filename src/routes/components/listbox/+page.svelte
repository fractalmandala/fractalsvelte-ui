<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight, luGlobe, luServer, luWifi } from '@fractaldesign/icons/lucide';
	import { Listbox, type ListboxItemState } from '@fractaldesign/fractalsvelte-ui/listbox';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/listbox/api.md?raw';
	import comments from '../../../lib/components/listbox/comments.md?raw';
	import demos from '../../../lib/components/listbox/demos.md?raw';

	const FRAMEWORKS = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'remix', label: 'Remix' },
		{ value: 'vite', label: 'Vite' },
		{ value: 'bun', label: 'Bun' }
	];

	const DEPENDENCIES = [
		{ value: 'fractalstyler', label: '@fractaldesign/fractalstyler' },
		{ value: 'icons', label: '@fractaldesign/icons' },
		{ value: 'bits-ui', label: 'bits-ui' },
		{ value: 'runed', label: 'runed' },
		{ value: 'publint', label: 'publint' }
	];

	const REGIONS = [
		{
			heading: 'Americas',
			options: [
				{ value: 'us-east', label: 'US East (N. Virginia)' },
				{ value: 'us-west', label: 'US West (Oregon)' },
				{ value: 'sa-east', label: 'South America (Sao Paulo)' }
			]
		},
		{
			heading: 'Europe & Asia-Pacific',
			options: [
				{ value: 'eu-west', label: 'Europe (Ireland)' },
				{ value: 'ap-south', label: 'Asia Pacific (Mumbai)' },
				{ value: 'ap-northeast', label: 'Asia Pacific (Tokyo)' }
			]
		}
	];

	const NODES = [
		{ value: 'edge-01', label: 'edge-01', meta: '32 GB', online: true },
		{ value: 'edge-02', label: 'edge-02', meta: '32 GB', online: true },
		{ value: 'build-07', label: 'build-07', meta: '128 GB', online: false },
		{ value: 'cache-03', label: 'cache-03', meta: '8 GB', online: true }
	];

	let framework = $state('sveltekit');
	let frameworkHighlight = $state('');
	let dependencies = $state<string[]>(['fractalstyler', 'bits-ui']);
	let region = $state('ap-south');
	let node = $state('edge-01');
	let filtered = $state('edge-01');
	let compact = $state('a');
	let query = $state('');

	const filteredNodes = $derived(
		query.trim() ? NODES.filter((item) => item.label.includes(query.trim())) : NODES
	);

	function resetDependencies() {
		dependencies = ['fractalstyler', 'bits-ui'];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Listbox</h1>
	<p class="page-desc text-secondary">
		Inline ARIA listbox with activedescendant highlighting, typeahead, groups and multi-select.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="single"
		demos={demos}
		title="Single Selection"
		description="Arrow keys move the highlight and commit it, typeahead jumps to a label, Escape clears the highlight."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Listbox.Root
				bind:value={framework}
				bind:highlightedValue={frameworkHighlight}
				label="Framework"
			>
				<Listbox.Value placeholder="Nothing selected yet" class="px-sm py-xs bb-sub text-xs" />
				{#each FRAMEWORKS as item (item.value)}
					<Listbox.Item value={item.value} label={item.label} />
				{/each}
			</Listbox.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>value:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{framework || 'none'}
				</span>
				<span>highlighted:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{frameworkHighlight || 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Selection"
		description="Click to replace, Ctrl or Cmd click to toggle, Shift+Arrow to extend, Ctrl+A to take all."
		align="top"
	>
		{#snippet controls()}
			<button
				type="button"
				class="btn outline h-bs mincurved px-sm text-sm pointer focus-ring"
				onclick={resetDependencies}
			>
				Reset selection
			</button>
		{/snippet}
		<div class="box gap-md wfull measure-md">
			<Listbox.Root
				type="multiple"
				bind:value={dependencies}
				label="Dependencies"
				selectOnFocus={false}
				maxHeight="max-h-sm"
			>
				{#each DEPENDENCIES as item (item.value)}
					<Listbox.Item value={item.value} label={item.label} />
				{/each}
			</Listbox.Root>
			<div class="box gap-xs ta-l wfull min0">
				<span class="text-xs text-muted">{dependencies.length} of {DEPENDENCIES.length} selected</span>
				<span class="row wrap ycenter gap-xs text-xs font-mono">
					{#each dependencies as chosen (chosen)}
						<span class="px-xs py-xs mincurved bg-panel border-subtle text-theme">{chosen}</span>
					{/each}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grouped"
		demos={demos}
		title="Groups & Headings"
		description="Options nested under group headings, with a separator drawn between the two regions."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Listbox.Root bind:value={region} label="Deployment region">
				{#each REGIONS as group, index (group.heading)}
					{#if index > 0}
						<Listbox.Separator />
					{/if}
					<Listbox.Group>
						<Listbox.GroupHeading>{group.heading}</Listbox.GroupHeading>
						{#each group.options as item (item.value)}
							<Listbox.Item value={item.value} label={item.label} />
						{/each}
					</Listbox.Group>
				{/each}
			</Listbox.Root>
			<p class="text-xs font-mono text-secondary">region: {region}</p>
		</div>
	</PreviewStage>

	{#snippet registerBody(state: ListboxItemState)}
		<span class="row ycenter gap-xs wfull min0">
			<span class={state.selected ? 'text-theme weight-500' : ''}>Register a new node</span>
			<span class="push-left text-muted" aria-hidden="true">
				<Icon icon={luChevronRight} size={13} />
			</span>
		</span>
	{/snippet}
	<PreviewStage
		demo="custom-rows"
		demos={demos}
		title="Row Slots"
		description="`leading` and `trailing` snippets for icons and meta text, plus a custom `children` body."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Listbox.Root bind:value={node} label="Build nodes">
				{#each NODES as item (item.value)}
					<Listbox.Item value={item.value} label={item.label}>
						{#snippet leading(state)}
							<span class={state.selected ? 'text-theme' : 'text-muted'}>
								<Icon icon={item.online ? luWifi : luServer} size={14} />
							</span>
						{/snippet}
						{#snippet trailing(state)}
							<span class={state.highlighted ? 'text-primary' : 'text-muted'}>{item.meta}</span>
						{/snippet}
					</Listbox.Item>
				{/each}
				<Listbox.Item value="register" label="Register a new node" children={registerBody} />
			</Listbox.Root>
			<p class="text-xs font-mono text-secondary">node: {node}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Disabled, Empty & Unbounded"
		description="A disabled listbox, a filtered empty state with offline rows disabled, and a frameless list."
		align="top"
	>
		<div class="box gap-lg wfull measure-md">
			<Listbox.Root disabled label="Locked region picker">
				<Listbox.Item value="a" label="Locked option" />
				<Listbox.Item value="b" label="Another locked option" />
			</Listbox.Root>

			<div class="box gap-xs wfull min0 ta-l">
				<input
					bind:value={query}
					type="text"
					placeholder="Filter node names"
					aria-label="Filter node names"
					class="input field border bg-input px-sm py-xs mincurved text-sm wfull min0"
				/>
				<Listbox.Root bind:value={filtered} label="Filtered nodes" maxHeight="max-h-xs">
					{#each filteredNodes as item (item.value)}
						<Listbox.Item value={item.value} label={item.label} disabled={!item.online}>
							{#snippet trailing(state)}
								<span class={state.highlighted ? 'text-primary' : 'text-muted'}>
									{item.online ? 'online' : 'offline'}
								</span>
							{/snippet}
						</Listbox.Item>
					{/each}
					{#if filteredNodes.length === 0}
						<Listbox.Empty text="No node matches that filter." />
					{/if}
				</Listbox.Root>
			</div>

			<Listbox.Root
				bind:value={compact}
				label="Frameless listbox"
				maxHeight="none"
				pad="pad-none"
				shape="rect"
			>
				<Listbox.Item value="a" label="Compact first row">
					{#snippet leading(state)}
						<span class={state.selected ? 'text-theme' : 'text-muted'}>
							<Icon icon={luGlobe} size={14} />
						</span>
					{/snippet}
				</Listbox.Item>
				<Listbox.Item value="b" label="Compact second row" />
			</Listbox.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
