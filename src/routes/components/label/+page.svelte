<script lang="ts">
	import { Checkbox } from '@fractaldesign/fractalsvelte-ui/checkbox';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { TEXT_SIZES, type TextColor } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/label/api.md?raw';
	import comments from '../../../lib/components/label/comments.md?raw';
	import demos from '../../../lib/components/label/demos.md?raw';

	const SEMANTIC_COLORS: readonly TextColor[] = ['text-primary', 'text-secondary', 'text-muted'];
	const TONE_COLORS: readonly TextColor[] = [
		'text-neutral',
		'text-info',
		'text-success',
		'text-warning',
		'text-danger'
	];

	const uid = $props.id();
	let agreed = $state(true);
</script>

<header class="page-header">
	<h1 class="page-title">Label</h1>
	<p class="page-desc text-secondary">
		Form label paired with a control so clicking the label focuses or toggles it.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Every font size rung from text-xs to text-3xl."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each TEXT_SIZES as textSize (textSize)}
				<Label.Root {textSize}>{textSize}</Label.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="colors-and-tones"
		demos={demos}
		title="Colors & Tones"
		description="Neutral surface colors paired with all five status text tones."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-lg">
				{#each SEMANTIC_COLORS as textColor (textColor)}
					<Label.Root textSize="text-md" {textColor}>{textColor}</Label.Root>
				{/each}
			</div>
			<div class="row wrap xcenter ycenter gap-lg">
				{#each TONE_COLORS as textColor (textColor)}
					<Label.Root textSize="text-md" {textColor}>{textColor}</Label.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="control-pairing"
		demos={demos}
		title="Control Pairing"
		description="Clicking the label toggles its paired checkbox via for and id."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<div class="row ycenter gap-sm">
				<Checkbox.Root id={`${uid}-agree`} bind:checked={agreed} />
				<Label.Root for={`${uid}-agree`} textSize="text-md">
					Enable weekly summaries
				</Label.Root>
			</div>
			<span
				class="px-sm py-xs round text-xs weight-500"
				data-tone={agreed ? 'success' : 'neutral'}
			>
				{agreed ? 'Enabled' : 'Disabled'}
			</span>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
