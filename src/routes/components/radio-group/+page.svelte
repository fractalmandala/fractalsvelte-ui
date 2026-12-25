<script lang="ts">
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { RadioGroup } from '@fractaldesign/fractalsvelte-ui/radio-group';
	import type { Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/radio-group/api.md?raw';
	import comments from '../../../lib/components/radio-group/comments.md?raw';
	import demos from '../../../lib/components/radio-group/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-sm', 'h-md', 'h-bs'];
	const OPTIONS = [
		{ value: 'starter', label: 'Starter' },
		{ value: 'pro', label: 'Pro' },
		{ value: 'team', label: 'Team' }
	] as const;

	const uid = $props.id();
	let verticalPlan = $state('pro');
	let horizontalPlan = $state('starter');
	let sizedPlan = $state('pro');
</script>

<header class="page-header">
	<h1 class="page-title">Radio Group</h1>
	<p class="page-desc text-secondary">
		Single-choice option group with arrow-key navigation and vertical or horizontal layout.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Vertical and non-wrapping horizontal radio groups shown side by side."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Vertical ({verticalPlan})</div>
				<RadioGroup.Root bind:value={verticalPlan} orientation="vertical" gap="gap-sm">
					{#each OPTIONS as opt (opt.value)}
						<div class="row ycenter gap-sm">
							<RadioGroup.Item id={`${uid}-v-${opt.value}`} value={opt.value} />
							<Label.Root for={`${uid}-v-${opt.value}`} textSize="text-md">{opt.label}</Label.Root>
						</div>
					{/each}
				</RadioGroup.Root>
			</div>

			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Horizontal ({horizontalPlan})</div>
				<RadioGroup.Root bind:value={horizontalPlan} orientation="horizontal" gap="gap-bs">
					{#each OPTIONS as opt (opt.value)}
						<div class="row ycenter gap-sm shrink-0">
							<RadioGroup.Item id={`${uid}-h-${opt.value}`} value={opt.value} />
							<Label.Root for={`${uid}-h-${opt.value}`} textSize="text-md">{opt.label}</Label.Root>
						</div>
					{/each}
				</RadioGroup.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Supported radio indicator sizes from h-sm to h-bs."
		align="top"
	>
		<RadioGroup.Root bind:value={sizedPlan} orientation="horizontal" gap="gap-xl">
			{#each DEMO_SIZES as size (size)}
				<div class="row ycenter gap-sm shrink-0">
					<RadioGroup.Item id={`${uid}-sz-${size}`} value={size} {size} />
					<Label.Root for={`${uid}-sz-${size}`} textSize="text-md">{size}</Label.Root>
				</div>
			{/each}
		</RadioGroup.Root>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Disabling the whole group compared with disabling a single option."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Whole Group Disabled</div>
				<RadioGroup.Root value="pro" disabled gap="gap-sm">
					{#each OPTIONS as opt (opt.value)}
						<div class="row ycenter gap-sm">
							<RadioGroup.Item id={`${uid}-dg-${opt.value}`} value={opt.value} />
							<Label.Root for={`${uid}-dg-${opt.value}`} textSize="text-md" textColor="text-muted">
								{opt.label}
							</Label.Root>
						</div>
					{/each}
				</RadioGroup.Root>
			</div>

			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Single Item Disabled</div>
				<RadioGroup.Root value="starter" gap="gap-sm">
					{#each OPTIONS as opt (opt.value)}
						{@const isItemDisabled = opt.value === 'pro'}
						<div class="row ycenter gap-sm">
							<RadioGroup.Item
								id={`${uid}-di-${opt.value}`}
								value={opt.value}
								disabled={isItemDisabled}
							/>
							<Label.Root
								for={`${uid}-di-${opt.value}`}
								textSize="text-md"
								textColor={isItemDisabled ? 'text-muted' : 'text-primary'}
							>
								{opt.label}{isItemDisabled ? ' (disabled)' : ''}
							</Label.Root>
						</div>
					{/each}
				</RadioGroup.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
