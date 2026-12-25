<script lang="ts">
	import { Spinner } from '@fractaldesign/fractalsvelte-ui/spinner';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/spinner/api.md?raw';
	import comments from '../../../lib/components/spinner/comments.md?raw';
	import demos from '../../../lib/components/spinner/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Spinner</h1>
	<p class="page-desc text-secondary">Accessible indeterminate loading spinner.</p>
</header>

<article class="page-content">
	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Spinner size steps." align="top">
		<div class="row wrap xcenter ycenter gap-lg">
			<Spinner.Root size="h-xs" />
			<Spinner.Root size="h-sm" />
			<Spinner.Root size="h-md" />
			<Spinner.Root size="h-lg" />
			<Spinner.Root size="h-xl" />
		</div>
	</PreviewStage>

	<PreviewStage demo="tones" demos={demos} title="Tones" description="Status color tokens." align="top">
		<div class="row wrap xcenter ycenter gap-lg">
			<Spinner.Root textColor="text-primary" />
			<Spinner.Root textColor="text-muted" />
			<Spinner.Root textColor="text-info" />
			<Spinner.Root textColor="text-success" />
			<Spinner.Root textColor="text-danger" />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
