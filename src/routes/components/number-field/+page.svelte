<script lang="ts">
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/number-field/api.md?raw';
	import comments from '../../../lib/components/number-field/comments.md?raw';
	import demos from '../../../lib/components/number-field/demos.md?raw';
	import { CONTROL_SHAPES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';

	const DEMO_SIZES: readonly Size[] = ['h-md', 'h-lg', 'h-xl'];
	const LOCALES = ['en-US', 'de-DE', 'en-IN'];

	let seats = $state(2);
	let price = $state(1299.5);
	let rate = $state(4.25);
	let shared = $state(98765.43);
	let volume = $state(6);
</script>

<header class="page-header">
	<h1 class="page-title">Number Field</h1>
	<p class="page-desc text-secondary">
		Locale-aware numeric input with step buttons, clamping, and snap-to-grid formatting.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="quantity"
		demos={demos}
		title="Quantity Stepper"
		description="Seats bounded 0 to 12; hold a step button to repeat, watch the limit announcement below."
		align="top"
	>
		<div class="box gap-md wfull measure-sm">
			<Label.Root for="demo-seats">Seats</Label.Root>
			<NumberField.Root
				id="demo-seats"
				bind:value={seats}
				min={0}
				max={12}
				placeholder="No booking"
			/>
			<p class="text-xs font-mono text-secondary">value: {seats === null ? 'empty' : seats}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="currency-affixes"
		demos={demos}
		title="Currency With Affixes"
		description="Dollar prefix, grouping via the en-US locale, and a function-form suffix that follows the value."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<NumberField.Root
				bind:value={price}
				min={0}
				max={50000}
				step={0.5}
				prefix="$"
				suffix={(value) => (value !== null && value >= 10000 ? ' incl. tax' : '')}
			/>
			<NumberField.Root bind:value={price} prefix="Refunded $" suffix=" net" />
			<p class="text-xs font-mono text-secondary">shared model: {price}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="locales-precision"
		demos={demos}
		title="Locales & Precision"
		description="The same number rendered in three locales, and a fractional 0.25 step whose decimals the formatter derives."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			{#each LOCALES as locale (locale)}
				<div class="box gap-xs wfull">
					<span class="text-xs font-mono text-muted">{locale}</span>
					<NumberField.Root bind:value={shared} {locale} min={0} />
				</div>
			{/each}
			<div class="box gap-xs wfull">
				<span class="text-xs font-mono text-muted">step 0.25 · largeStep 1</span>
				<NumberField.Root bind:value={rate} min={0} max={10} step={0.25} largeStep={1} />
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-states"
		demos={demos}
		title="Sizes & States"
		description="Field height rungs, corner shapes, and the disabled, readonly, and invalid treatments."
		align="top"
	>
		<div class="box gap-lg wfull measure-sm">
			<div class="row wrap ycenter gap-md">
				{#each DEMO_SIZES as size (size)}
					<NumberField.Root {size} value={8} min={0} max={20} />
				{/each}
			</div>
			<div class="row wrap ycenter gap-md">
				{#each CONTROL_SHAPES as shape (shape)}
					<NumberField.Root {shape} size="h-md" value={4} />
				{/each}
			</div>
			<div class="box gap-sm wfull">
				<NumberField.Root value={15} disabled />
				<NumberField.Root value={7} readonly />
				<NumberField.Root value={99} min={0} max={50} invalid />
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="custom-layout"
		demos={demos}
		title="Custom Layout"
		description="The Input and both step buttons composed manually through the children snippet: centered digits with a vertical stepper column."
		align="top"
	>
		<div class="box gap-md wfull measure-sm">
			<NumberField.Root
				bind:value={volume}
				min={0}
				max={11}
				align="center"
			>
				{#snippet children(state)}
					<NumberField.Input />
					<span class="box shrink-0">
						<NumberField.Increment label="Increase volume" />
						<NumberField.Decrement label="Decrease volume" />
					</span>
					<span class="sr-only">Volume {state.value}</span>
				{/snippet}
			</NumberField.Root>
			<p class="text-xs font-mono text-secondary">volume: {volume}</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
