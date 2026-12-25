<script lang="ts">
	import { ColorPicker } from '@fractaldesign/fractalsvelte-ui/color-picker';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/color-picker/api.md?raw';
	import comments from '../../../lib/components/color-picker/comments.md?raw';
	import demos from '../../../lib/components/color-picker/demos.md?raw';

	let accent = $state('#10b981');
	let rowA = $state('#3b82f6');
	let rowB = $state('#8b5cf6');
	let rowC = $state('#ec4899');
	let formColor = $state('#f59e0b');
	let submitted = $state<string[]>([]);

	function handleFormSubmit(event: SubmitEvent): void {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		submitted = [...submitted, `${String(data.get('accent') ?? '')} @ ${new Date().toLocaleTimeString()}`];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Color Picker</h1>
	<p class="page-desc text-secondary">
		Native colour well plus a validated hex field sharing one bindable `#rrggbb` value.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Open the OS colour well or type a hex value; both stay in sync."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<ColorPicker.Root bind:value={accent}>
				<ColorPicker.Native />
				<ColorPicker.Input />
			</ColorPicker.Root>
			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>value:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{accent}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes & Shapes"
		description="Root size and shape axes inherited by both parts."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<ColorPicker.Root bind:value={rowA} size="h-md" shape="mincurved">
				<ColorPicker.Native />
				<ColorPicker.Input />
			</ColorPicker.Root>
			<ColorPicker.Root bind:value={rowB} size="h-lg" shape="modern">
				<ColorPicker.Native />
				<ColorPicker.Input />
			</ColorPicker.Root>
			<ColorPicker.Root bind:value={rowC} size="h-xl" shape="curved">
				<ColorPicker.Native />
				<ColorPicker.Input />
			</ColorPicker.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="form-field"
		demos={demos}
		title="Form Field"
		description="Named hidden input submits the colour with a native form."
		align="top"
		logs={submitted}
	>
		<div class="box gap-md wfull measure-md">
			<form onsubmit={handleFormSubmit} class="row wrap ycenter gap-sm wfull min0">
				<ColorPicker.Root bind:value={formColor} name="accent">
					<ColorPicker.Native />
					<ColorPicker.Input />
				</ColorPicker.Root>
				<button type="submit" class="btn primary px-md h-bs mincurved text-sm pointer focus-ring">
					Submit
				</button>
			</form>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
