<script lang="ts">
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/input/api.md?raw';
	import comments from '../../../lib/components/input/comments.md?raw';
	import demos from '../../../lib/components/input/demos.md?raw';

	let query = $state('');
</script>

<header class="page-header">
	<h1 class="page-title">Input</h1>
	<p class="page-desc text-secondary">Single-line text input using Fractalstyler field tokens.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic & Invalid" description="Bound input and invalid state." align="top">
		<div class="box gap-sm wfull measure-md">
			<Input.Root bind:value={query} placeholder="Search library..." />
			<Input.Root value="invalid-slug!" invalid />
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Height steps from h-md to h-xl." align="top">
		<div class="box gap-sm wfull measure-md">
			<Input.Root size="h-md" placeholder="h-md" />
			<Input.Root size="h-lg" placeholder="h-lg" />
			<Input.Root size="h-xl" placeholder="h-xl" />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
