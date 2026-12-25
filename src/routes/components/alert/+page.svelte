<script lang="ts">
	import { Alert } from '@fractaldesign/fractalsvelte-ui/alert';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/alert/api.md?raw';
	import comments from '../../../lib/components/alert/comments.md?raw';
	import demos from '../../../lib/components/alert/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Alert</h1>
	<p class="page-desc text-secondary">Inline status banner for notices, warnings, and errors.</p>
</header>

<article class="page-content">
	<PreviewStage demo="tones" demos={demos} title="Tones" description="All five semantic status tones." align="top">
		<div class="box gap-sm wfull measure-md">
			{#each TONES as tone (tone)}
				<Alert.Root {tone}>
					<Alert.Title>{tone}</Alert.Title>
					<Alert.Description>This callout communicates a {tone} state.</Alert.Description>
				</Alert.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
