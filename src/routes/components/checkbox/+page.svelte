<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { CONTROL_SHAPES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/checkbox/api.md?raw';
	import comments from '../../../lib/components/checkbox/comments.md?raw';
	import demos from '../../../lib/components/checkbox/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-sm', 'h-md', 'h-bs'];
	const GROUP_ITEMS = [
		{ value: 'alerts', label: 'Alerts' },
		{ value: 'backups', label: 'Backups' },
		{ value: 'audit', label: 'Audit' }
	] as const;

	const uid = $props.id();
	let uncheckedBox = $state(false);
	let checkedBox = $state(true);
	let indeterminateBox = $state(true);
	let selectedFeatures = $state<string[]>(['alerts', 'audit']);
</script>

<header class="page-header">
	<h1 class="page-title">Checkbox</h1>
	<p class="page-desc text-secondary">
		Multi-state checkbox supporting checked, unchecked, indeterminate, and grouped values.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="states"
		demos={demos}
		title="States"
		description="Interactive unchecked, checked, indeterminate, and disabled checkboxes."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-unchecked`} bind:checked={uncheckedBox} />
				<Label.Root for={`${uid}-unchecked`} textSize="text-md">Unchecked</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-checked`} bind:checked={checkedBox} />
				<Label.Root for={`${uid}-checked`} textSize="text-md">Checked</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-mixed`} bind:indeterminate={indeterminateBox} />
				<Label.Root for={`${uid}-mixed`} textSize="text-md">Indeterminate</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-dis-off`} disabled />
				<Label.Root for={`${uid}-dis-off`} textSize="text-md" textColor="text-muted">
					Disabled off
				</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-dis-on`} checked disabled />
				<Label.Root for={`${uid}-dis-on`} textSize="text-md" textColor="text-muted">
					Disabled on
				</Label.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Supported checkbox dimensions from h-sm to h-bs."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			{#each DEMO_SIZES as size (size)}
				<div class="row ycenter gap-sm">
					<Checkbox.Root id={`${uid}-sz-${size}`} {size} checked />
					<Label.Root for={`${uid}-sz-${size}`} textSize="text-md">{size}</Label.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes"
		demos={demos}
		title="Shapes"
		description="All five corner radius steps from sharp to round."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			{#each CONTROL_SHAPES as shape (shape)}
				<div class="row ycenter gap-sm">
					<Checkbox.Root id={`${uid}-sh-${shape}`} {shape} checked />
					<Label.Root for={`${uid}-sh-${shape}`} textSize="text-md">{shape}</Label.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="group-orientations"
		demos={demos}
		title="Group Orientations & Shared Array"
		description="Vertical and non-wrapping horizontal Checkbox.Group synced to one shared string[] value."
		align="top"
	>
		<div class="box gap-lg xcenter wfull">
			<div class="row wrap xcenter ytop gap-xl">
				<div class="box gap-sm">
					<Checkbox.Group bind:value={selectedFeatures} orientation="vertical">
						<Checkbox.GroupLabel>Vertical group</Checkbox.GroupLabel>
						{#each GROUP_ITEMS as item (item.value)}
							<div class="row ycenter gap-sm">
								<Checkbox.Root id={`${uid}-v-${item.value}`} value={item.value} />
								<Label.Root for={`${uid}-v-${item.value}`} textSize="text-md">
									{item.label}
								</Label.Root>
							</div>
						{/each}
					</Checkbox.Group>
				</div>

				<div class="box gap-sm">
					<div class="text-xs text-muted tt-u weight-600">Horizontal group</div>
					<Checkbox.Group bind:value={selectedFeatures} orientation="horizontal" gap="gap-bs">
						{#each GROUP_ITEMS as item (item.value)}
							<div class="row ycenter gap-sm shrink-0">
								<Checkbox.Root id={`${uid}-h-${item.value}`} value={item.value} />
								<Label.Root for={`${uid}-h-${item.value}`} textSize="text-md">
									{item.label}
								</Label.Root>
							</div>
						{/each}
					</Checkbox.Group>
				</div>
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				<Button.Root
					size="h-bs"
					variant="outline"
					onclick={() => (selectedFeatures = GROUP_ITEMS.map((i) => i.value))}
				>
					Select All
				</Button.Root>
				<Button.Root size="h-bs" variant="outline" onclick={() => (selectedFeatures = [])}>
					Clear
				</Button.Root>
				<span class="text-sm text-secondary">Selected:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'None'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="group-disabled"
		demos={demos}
		title="Disabled Group"
		description="Setting disabled on Checkbox.Group locks every checkbox in the group together."
		align="top"
	>
		<Checkbox.Group value={['alerts']} orientation="horizontal" gap="gap-bs" disabled>
			{#each GROUP_ITEMS as item (item.value)}
				<div class="row ycenter gap-sm shrink-0">
					<Checkbox.Root id={`${uid}-dis-${item.value}`} value={item.value} />
					<Label.Root for={`${uid}-dis-${item.value}`} textSize="text-md" textColor="text-muted">
						{item.label}
					</Label.Root>
				</div>
			{/each}
		</Checkbox.Group>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
