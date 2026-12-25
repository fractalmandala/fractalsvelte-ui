<script lang="ts">
	import { Select } from '@fractaldesign/fractalsvelte-ui/select';
	import { OVERLAY_SURFACES, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/select/api.md?raw';
	import comments from '../../../lib/components/select/comments.md?raw';
	import demos from '../../../lib/components/select/demos.md?raw';

	const FRAMEWORK_ITEMS = [
		{ value: 'svelte', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'vite', label: 'Vite' },
		{ value: 'bun', label: 'Bun Runtime' }
	];

	const PACKAGE_ITEMS = [
		{ value: 'fractalstyler', label: '@fractaldesign/fractalstyler' },
		{ value: 'icons', label: '@fractaldesign/icons' },
		{ value: 'bits-ui', label: 'bits-ui' },
		{ value: 'runed', label: 'runed' },
		{ value: 'publint', label: 'publint' }
	];

	const REGION_GROUPS = [
		{
			heading: 'Americas',
			options: [
				{ value: 'us-east', label: 'US East (N. Virginia)' },
				{ value: 'us-west', label: 'US West (Oregon)' },
				{ value: 'ca-central', label: 'Canada (Central)' },
				{ value: 'sa-east', label: 'South America (Sao Paulo)' }
			]
		},
		{
			heading: 'Europe & Asia-Pacific',
			options: [
				{ value: 'eu-west', label: 'Europe (Ireland)' },
				{ value: 'eu-central', label: 'Europe (Frankfurt)' },
				{ value: 'ap-south', label: 'Asia Pacific (Mumbai)' },
				{ value: 'ap-northeast', label: 'Asia Pacific (Tokyo)' },
				{ value: 'ap-southeast', label: 'Asia Pacific (Singapore)' }
			]
		}
	];

	const ALL_REGION_ITEMS = REGION_GROUPS.flatMap((group) => group.options);
	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let singleValue = $state('svelte');
	let multiValues = $state<string[]>(['fractalstyler', 'bits-ui']);
	let groupedRegion = $state('ap-south');
	let surfaceVal = $state('a');
	let widthVal = $state('short');
</script>

<header class="page-header">
	<h1 class="page-title">Select</h1>
	<p class="page-desc text-secondary">
		Accessible single and multi-value option dropdown with typeahead, scrolling, and groups.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="single"
		demos={demos}
		title="Single Selection"
		description="Pick one option using keyboard arrow navigation, typeahead, or pointer selection."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Select.Root type="single" bind:value={singleValue} items={FRAMEWORK_ITEMS}>
				<Select.Trigger class="width-sm">
					<Select.Value placeholder="Choose framework..." />
				</Select.Trigger>
				<Select.Portal>
					<Select.Content width="width-sm">
						<Select.Viewport>
							{#each FRAMEWORK_ITEMS as item (item.value)}
								<Select.Item value={item.value} label={item.label} />
							{/each}
						</Select.Viewport>
					</Select.Content>
				</Select.Portal>
			</Select.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Selected value:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{singleValue || 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Selection"
		description="Bind an array of selected choices displayed automatically in Select.Value."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Select.Root type="multiple" bind:value={multiValues} items={PACKAGE_ITEMS}>
				<Select.Trigger class="width-sm">
					<Select.Value placeholder="Select dependencies..." />
				</Select.Trigger>
				<Select.Portal>
					<Select.Content width="width-sm">
						<Select.Viewport>
							{#each PACKAGE_ITEMS as item (item.value)}
								<Select.Item value={item.value} label={item.label} />
							{/each}
						</Select.Viewport>
					</Select.Content>
				</Select.Portal>
			</Select.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>selected ({multiValues.length}):</span>
				<span class="px-sm py-xs round bg-panel border-subtle text-primary">
					{multiValues.length ? multiValues.join(', ') : 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="groups-and-scroll"
		demos={demos}
		title="Groups & Scroll Buttons"
		description="Grouped regions inside a bounded scroll viewport with up/down scroll indicators."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Select.Root type="single" bind:value={groupedRegion} items={ALL_REGION_ITEMS}>
				<Select.Trigger class="width-sm">
					<Select.Value placeholder="Select deployment region..." />
				</Select.Trigger>
				<Select.Portal>
					<Select.Content width="width-sm">
						<Select.ScrollUpButton />
						<Select.Viewport class="max-h-xs">
							{#each REGION_GROUPS as group (group.heading)}
								<Select.Group>
									<Select.GroupHeading>{group.heading}</Select.GroupHeading>
									{#each group.options as item (item.value)}
										<Select.Item value={item.value} label={item.label} />
									{/each}
								</Select.Group>
							{/each}
						</Select.Viewport>
						<Select.ScrollDownButton />
					</Select.Content>
				</Select.Portal>
			</Select.Root>

			<div class="row ycenter gap-sm text-xs font-mono text-secondary">
				<span>region: {groupedRegion}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Overlay surface recipes and width-* dropdown list rungs."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<Select.Root type="single" bind:value={surfaceVal}>
						<Select.Trigger>{surface}</Select.Trigger>
						<Select.Portal>
							<Select.Content {surface}>
								<Select.Viewport>
									<Select.Item value="a" label="Option Alpha" />
									<Select.Item value="b" label="Option Beta" />
									<Select.Item value="c" label="Option Gamma" />
								</Select.Viewport>
							</Select.Content>
						</Select.Portal>
					</Select.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<Select.Root type="single" bind:value={widthVal}>
						<Select.Trigger variant="secondary" size="h-bs">{width}</Select.Trigger>
						<Select.Portal>
							<Select.Content {width}>
								<Select.Viewport>
									<Select.Item value="short" label="Sized with {width}" />
									<Select.Item value="alt" label="Secondary option" />
								</Select.Viewport>
							</Select.Content>
						</Select.Portal>
					</Select.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
