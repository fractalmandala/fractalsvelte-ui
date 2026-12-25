<script lang="ts">
	import { Textarea } from '@fractaldesign/fractalsvelte-ui/textarea';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/textarea/api.md?raw';
	import comments from '../../../lib/components/textarea/comments.md?raw';
	import demos from '../../../lib/components/textarea/demos.md?raw';

	let bio = $state('');
</script>

<header class="page-header">
	<h1 class="page-title">Textarea</h1>
	<p class="page-desc text-secondary">Multi-line text area styled with Fractalstyler field tokens.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic" description="Bound textarea with rows and placeholder." align="top">
		<div class="box gap-sm wfull measure-md">
			<Textarea.Root bind:value={bio} rows={3} placeholder="Write a short bio..." />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
