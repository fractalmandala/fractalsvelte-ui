<script lang="ts">
	import { Combobox } from '@fractaldesign/fractalsvelte-ui/combobox';
	import { OVERLAY_SURFACES, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/combobox/api.md?raw';
	import comments from '../../../lib/components/combobox/comments.md?raw';
	import demos from '../../../lib/components/combobox/demos.md?raw';

	const FRUIT_ITEMS = [
		{ value: 'mango', label: 'Mango' },
		{ value: 'papaya', label: 'Papaya' },
		{ value: 'lychee', label: 'Lychee' },
		{ value: 'guava', label: 'Guava' },
		{ value: 'jackfruit', label: 'Jackfruit' },
		{ value: 'pomegranate', label: 'Pomegranate' }
	];

	const TAG_ITEMS = [
		{ value: 'macos', label: 'macOS' },
		{ value: 'svelte5', label: 'Svelte 5' },
		{ value: 'bits-ui', label: 'Bits UI' },
		{ value: 'typescript', label: 'TypeScript' },
		{ value: 'fractalstyler', label: 'Fractalstyler' }
	];

	const COMPONENT_GROUPS = [
		{
			heading: 'Overlays',
			items: [
				{ value: 'dialog', label: 'Dialog' },
				{ value: 'popover', label: 'Popover' },
				{ value: 'tooltip', label: 'Tooltip' }
			]
		},
		{
			heading: 'Inputs',
			items: [
				{ value: 'select', label: 'Select' },
				{ value: 'combobox', label: 'Combobox' },
				{ value: 'pin-input', label: 'Pin Input' }
			]
		}
	];

	const ALL_GROUPED = COMPONENT_GROUPS.flatMap((group) => group.items);
	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let singleValue = $state('');
	let singleSearch = $state('');
	const filteredSingle = $derived(
		singleSearch.trim() === ''
			? FRUIT_ITEMS
			: FRUIT_ITEMS.filter((item) =>
					item.label.toLowerCase().includes(singleSearch.trim().toLowerCase())
				)
	);

	let multiValue = $state<string[]>(['svelte5']);
	let multiSearch = $state('');
	const filteredMulti = $derived(
		multiSearch.trim() === ''
			? TAG_ITEMS
			: TAG_ITEMS.filter((item) =>
					item.label.toLowerCase().includes(multiSearch.trim().toLowerCase())
				)
	);

	let groupedValue = $state('combobox');
	let groupedSearch = $state('');
	const filteredGroups = $derived(
		COMPONENT_GROUPS.map((group) => ({
			heading: group.heading,
			items:
				groupedSearch.trim() === ''
					? group.items
					: group.items.filter((item) =>
							item.label.toLowerCase().includes(groupedSearch.trim().toLowerCase())
						)
		})).filter((group) => group.items.length > 0)
	);

	let surfaceVal = $state('elevated');
	let widthVal = $state('width-xs');
</script>

<header class="page-header">
	<h1 class="page-title">Combobox</h1>
	<p class="page-desc text-secondary">
		Searchable input-driven dropdown supporting live filtering, multi-selection, and arrows.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="searchable-single"
		demos={demos}
		title="Searchable Single"
		description="Type into the input to narrow options or toggle the dropdown chevron button."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Combobox.Root
				type="single"
				bind:value={singleValue}
				items={FRUIT_ITEMS}
				onOpenChange={(next) => {
					if (!next) singleSearch = '';
				}}
			>
				<div class="row ycenter gap-sm wfull width-sm">
					<Combobox.Input
						placeholder="Search tropical fruits..."
						oninput={(event) => (singleSearch = event.currentTarget.value)}
					/>
					<Combobox.Trigger iconOnly aria-label="Toggle fruit options" />
				</div>
				<Combobox.Portal>
					<Combobox.Content width="width-sm">
						<Combobox.Viewport>
							{#if filteredSingle.length === 0}
								<div class="px-sm py-xs text-xs text-muted">No matching options</div>
							{:else}
								{#each filteredSingle as item (item.value)}
									<Combobox.Item value={item.value} label={item.label} />
								{/each}
							{/if}
						</Combobox.Viewport>
					</Combobox.Content>
				</Combobox.Portal>
			</Combobox.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Chosen fruit:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{singleValue || 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Search"
		description="Filter and toggle multiple tags stored in a bound array."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Combobox.Root
				type="multiple"
				bind:value={multiValue}
				items={TAG_ITEMS}
				onOpenChange={(next) => {
					if (!next) multiSearch = '';
				}}
			>
				<div class="row ycenter gap-sm wfull width-sm">
					<Combobox.Input
						placeholder="Filter stack tags..."
						oninput={(event) => (multiSearch = event.currentTarget.value)}
					/>
					<Combobox.Trigger iconOnly aria-label="Toggle stack tags" />
				</div>
				<Combobox.Portal>
					<Combobox.Content width="width-sm">
						<Combobox.Viewport>
							{#if filteredMulti.length === 0}
								<div class="px-sm py-xs text-xs text-muted">No matching tags</div>
							{:else}
								{#each filteredMulti as item (item.value)}
									<Combobox.Item value={item.value} label={item.label} />
								{/each}
							{/if}
						</Combobox.Viewport>
					</Combobox.Content>
				</Combobox.Portal>
			</Combobox.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>tags ({multiValue.length}):</span>
				<span class="px-sm py-xs round bg-panel border-subtle text-primary">
					{multiValue.length ? multiValue.join(', ') : 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="groups"
		demos={demos}
		title="Grouped Suggestions & Arrow"
		description="Search across categorized option groups with Combobox.Arrow pointing at the input."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Combobox.Root
				type="single"
				bind:value={groupedValue}
				items={ALL_GROUPED}
				onOpenChange={(next) => {
					if (!next) groupedSearch = '';
				}}
			>
				<div class="row ycenter gap-sm wfull width-sm">
					<Combobox.Input
						placeholder="Jump to component..."
						oninput={(event) => (groupedSearch = event.currentTarget.value)}
					/>
					<Combobox.Trigger iconOnly aria-label="Toggle components" />
				</div>
				<Combobox.Portal>
					<Combobox.Content width="width-sm">
						<Combobox.Arrow />
						<Combobox.Viewport>
							{#if filteredGroups.length === 0}
								<div class="px-sm py-xs text-xs text-muted">No components found</div>
							{:else}
								{#each filteredGroups as group (group.heading)}
									<Combobox.Group>
										<Combobox.GroupHeading>{group.heading}</Combobox.GroupHeading>
										{#each group.items as item (item.value)}
											<Combobox.Item value={item.value} label={item.label} />
										{/each}
									</Combobox.Group>
								{/each}
							{/if}
						</Combobox.Viewport>
					</Combobox.Content>
				</Combobox.Portal>
			</Combobox.Root>

			<div class="row ycenter gap-sm text-xs font-mono text-secondary">
				<span>component: {groupedValue || 'none'}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Compare overlay surfaces and width-* list dimensions."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<Combobox.Root type="single" bind:value={surfaceVal}>
						<Combobox.Trigger>{surface}</Combobox.Trigger>
						<Combobox.Portal>
							<Combobox.Content {surface}>
								<Combobox.Viewport>
									<Combobox.Item value={surface} label="Surface: {surface}" />
									<Combobox.Item value="secondary" label="Secondary item" />
								</Combobox.Viewport>
							</Combobox.Content>
						</Combobox.Portal>
					</Combobox.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<Combobox.Root type="single" bind:value={widthVal}>
						<Combobox.Trigger variant="secondary" size="h-bs">{width}</Combobox.Trigger>
						<Combobox.Portal>
							<Combobox.Content {width}>
								<Combobox.Viewport>
									<Combobox.Item value={width} label="Width: {width}" />
									<Combobox.Item value="second" label="Secondary match" />
								</Combobox.Viewport>
							</Combobox.Content>
						</Combobox.Portal>
					</Combobox.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
