<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Card } from '@fractaldesign/fractalsvelte-ui/card';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/card/api.md?raw';
	import comments from '../../../lib/components/card/comments.md?raw';
	import demos from '../../../lib/components/card/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Card</h1>
	<p class="page-desc text-secondary">Surface container for grouped content and actions.</p>
</header>

<article class="page-content">
	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="Elevated, outlined, and paneled card variants." align="top">
		<div class="row wrap xcenter gap-md wfull">
			{#each ['elevated', 'outlined', 'paneled'] as const as surface (surface)}
				<Card.Root {surface} class="measure-md wfull">
					<Card.Title>{surface}</Card.Title>
					<Card.Description>Composable card built with Fractalstyler surface tokens.</Card.Description>
					<Card.Footer class="xright">
						<Button.Root variant="outline" size="h-md">Inspect</Button.Root>
					</Card.Footer>
				</Card.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
