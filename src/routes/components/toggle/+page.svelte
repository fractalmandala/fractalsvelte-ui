<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBold, luItalic, luUnderline } from '@fractaldesign/icons/lucide';
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';
	import { CONTROL_SHAPES, SIZES, TONES, VARIANTS } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/toggle/api.md?raw';
	import comments from '../../../lib/components/toggle/comments.md?raw';
	import demos from '../../../lib/components/toggle/demos.md?raw';

	let unpressed = $state(false);
	let pressed = $state(true);
	let boldOn = $state(true);
	let italicOn = $state(false);
	let underlineOn = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Toggle</h1>
	<p class="page-desc text-secondary">
		Two-state pressable button with variant, size, shape, and status tone presets.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="states"
		demos={demos}
		title="States"
		description="Interactive off and pressed toggles beside disabled off and disabled pressed states."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Toggle.Root bind:pressed={unpressed}>
				Off ({unpressed ? 'Pressed' : 'Off'})
			</Toggle.Root>
			<Toggle.Root bind:pressed>
				On ({pressed ? 'Pressed' : 'Off'})
			</Toggle.Root>
			<Toggle.Root disabled>Disabled off</Toggle.Root>
			<Toggle.Root pressed disabled>Disabled on</Toggle.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="variants"
		demos={demos}
		title="Variants"
		description="All 11 variants shown as toggle buttons."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-md">
				{#each VARIANTS as variant (variant)}
					<Toggle.Root {variant}>{variant}</Toggle.Root>
				{/each}
			</div>
			<div class="row wrap xcenter ycenter gap-md">
				{#each VARIANTS as variant (variant)}
					<Toggle.Root {variant} pressed>{variant}</Toggle.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Every height step from h-xs to h-3xl."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each SIZES as size (size)}
				<Toggle.Root {size} pressed>{size}</Toggle.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes"
		demos={demos}
		title="Shapes"
		description="Every corner radius preset from rect to round."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each CONTROL_SHAPES as shape (shape)}
				<Toggle.Root {shape} pressed>{shape}</Toggle.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="All 5 status tones: neutral, info, success, warning, and danger."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each TONES as tone (tone)}
				<Toggle.Root {tone} pressed>{tone}</Toggle.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="icon-only"
		demos={demos}
		title="Icon-Only Formatting Controls"
		description="Compact square iconOnly toggle buttons across sizes."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Toggle.Root iconOnly bind:pressed={boldOn} aria-label="Toggle bold">
				<Icon icon={luBold} size={14} />
			</Toggle.Root>
			<Toggle.Root iconOnly bind:pressed={italicOn} aria-label="Toggle italic">
				<Icon icon={luItalic} size={14} />
			</Toggle.Root>
			<Toggle.Root iconOnly bind:pressed={underlineOn} aria-label="Toggle underline">
				<Icon icon={luUnderline} size={14} />
			</Toggle.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
