<script lang="ts">
	import { Autocomplete } from '@fractaldesign/fractalsvelte-ui/autocomplete';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/autocomplete/api.md?raw';
	import comments from '../../../lib/components/autocomplete/comments.md?raw';
	import demos from '../../../lib/components/autocomplete/demos.md?raw';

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
				{ value: 'autocomplete', label: 'Autocomplete' }
			]
		}
	];

	const ANIMAL_ITEMS = [
		{ value: 'otter', label: 'Otter' },
		{ value: 'quokka', label: 'Quokka' },
		{ value: 'capybara', label: 'Capybara' }
	];

	const ALL_GROUPED = COMPONENT_GROUPS.flatMap((group) => group.items);

	function matches(label: string, query: string): boolean {
		return label.toLowerCase().includes(query.trim().toLowerCase());
	}

	let fruitValue = $state('');
	let fruitSearch = $state('');
	const filteredFruits = $derived(
		fruitSearch.trim() === '' ? FRUIT_ITEMS : FRUIT_ITEMS.filter((item) => matches(item.label, fruitSearch))
	);

	let tagValue = $state<string[]>(['svelte5']);
	let tagSearch = $state('');
	const filteredTags = $derived(
		tagSearch.trim() === '' ? TAG_ITEMS : TAG_ITEMS.filter((item) => matches(item.label, tagSearch))
	);

	let componentValue = $state('');
	let componentSearch = $state('');
	const filteredGroups = $derived(
		COMPONENT_GROUPS.map((group) => ({
			heading: group.heading,
			items: group.items.filter((item) => matches(item.label, componentSearch))
		})).filter((group) => group.items.length > 0)
	);

	let animalValue = $state('');
	let animalSearch = $state('');
	const filteredAnimals = $derived(
		animalSearch.trim() === ''
			? ANIMAL_ITEMS
			: ANIMAL_ITEMS.filter((item) => matches(item.label, animalSearch))
	);
</script>

<header class="page-header">
	<h1 class="page-title">Autocomplete</h1>
	<p class="page-desc text-secondary">
		Combobox-derived suggestion field: type to filter, click to pick, clear with one button.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Single-value autocomplete with live filtering and a clear button."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Autocomplete.Root type="single" bind:value={fruitValue} bind:inputValue={fruitSearch} items={FRUIT_ITEMS}>
				<Autocomplete.Input placeholder="Search tropical fruits..." />
				<Autocomplete.Portal>
					<Autocomplete.Content width="width-sm">
						<Autocomplete.Viewport>
							{#each filteredFruits as item (item.value)}
								<Autocomplete.Item value={item.value} label={item.label} />
							{/each}
						</Autocomplete.Viewport>
					</Autocomplete.Content>
				</Autocomplete.Portal>
			</Autocomplete.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Chosen fruit:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{fruitValue || 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Tags"
		description="Selections accumulate in a bound array; the clear button resets them."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Autocomplete.Root
				type="multiple"
				bind:value={tagValue}
				bind:inputValue={tagSearch}
				items={TAG_ITEMS}
			>
				<Autocomplete.Input placeholder="Filter stack tags..." />
				<Autocomplete.Portal>
					<Autocomplete.Content width="width-sm">
						<Autocomplete.Viewport>
							{#each filteredTags as item (item.value)}
								<Autocomplete.Item value={item.value} label={item.label} />
							{/each}
						</Autocomplete.Viewport>
					</Autocomplete.Content>
				</Autocomplete.Portal>
			</Autocomplete.Root>

			<div class="row wrap ycenter gap-sm text-xs font-mono text-secondary">
				<span>tags ({tagValue.length}):</span>
				<span class="px-sm py-xs round bg-panel border-subtle text-primary">
					{tagValue.length ? tagValue.join(', ') : 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="groups"
		demos={demos}
		title="Grouped & Arrow"
		description="Category headings with Autocomplete.Arrow pointing at the field."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Autocomplete.Root
				type="single"
				bind:value={componentValue}
				bind:inputValue={componentSearch}
				items={ALL_GROUPED}
			>
				<Autocomplete.Input placeholder="Jump to component..." />
				<Autocomplete.Portal>
					<Autocomplete.Content width="width-sm">
						<Autocomplete.Arrow />
						<Autocomplete.Viewport>
							{#if filteredGroups.length === 0}
								<Autocomplete.Empty>No components found</Autocomplete.Empty>
							{:else}
								{#each filteredGroups as group (group.heading)}
									<Autocomplete.Group>
										<Autocomplete.GroupHeading>{group.heading}</Autocomplete.GroupHeading>
										{#each group.items as item (item.value)}
											<Autocomplete.Item value={item.value} label={item.label} />
										{/each}
									</Autocomplete.Group>
								{/each}
							{/if}
						</Autocomplete.Viewport>
					</Autocomplete.Content>
				</Autocomplete.Portal>
			</Autocomplete.Root>

			<div class="row ycenter gap-sm text-xs font-mono text-secondary">
				<span>component: {componentValue || 'none'}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="empty-state"
		demos={demos}
		title="Empty State"
		description="Type anything that does not match to see the Autocomplete.Empty row."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Autocomplete.Root
				type="single"
				bind:value={animalValue}
				bind:inputValue={animalSearch}
				items={ANIMAL_ITEMS}
			>
				<Autocomplete.Input placeholder="Search cute animals..." />
				<Autocomplete.Portal>
					<Autocomplete.Content width="width-sm">
						<Autocomplete.Viewport>
							{#if filteredAnimals.length === 0}
								<Autocomplete.Empty>Nothing matches "{animalSearch}"</Autocomplete.Empty>
							{:else}
								{#each filteredAnimals as item (item.value)}
									<Autocomplete.Item value={item.value} label={item.label} />
								{/each}
							{/if}
						</Autocomplete.Viewport>
					</Autocomplete.Content>
				</Autocomplete.Portal>
			</Autocomplete.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
