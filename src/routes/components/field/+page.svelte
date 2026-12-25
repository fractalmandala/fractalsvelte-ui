<script lang="ts">
	import { Field } from '@fractaldesign/fractalsvelte-ui/field';
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/field/api.md?raw';
	import comments from '../../../lib/components/field/comments.md?raw';
	import demos from '../../../lib/components/field/demos.md?raw';

	const uid = $props.id();
	let handle = $state('');
</script>

<header class="page-header">
	<h1 class="page-title">Field</h1>
	<p class="page-desc text-secondary">Form field layout pairing a label, control, hint, and error.</p>
</header>

<article class="page-content">
	<PreviewStage demo="composed" demos={demos} title="Composed Field" description="Label, input, helper text, and live validation." align="top">
		<div class="box gap-md wfull measure-md">
			<Field.Root>
				<Label.Root for={uid}>Handle</Label.Root>
				<Input.Root id={uid} bind:value={handle} placeholder="amrit" invalid={handle.includes(' ')} />
				{#if handle.includes(' ')}
					<Field.Error>Handles cannot contain spaces.</Field.Error>
				{:else}
					<Field.Description>Lowercase letters, numbers, and underscores only.</Field.Description>
				{/if}
			</Field.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
