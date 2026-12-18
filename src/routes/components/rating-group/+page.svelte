<script lang="ts">
	import { hasDemo, RatingGroup } from '#lib';

	let rating = $state(3.5);
</script>

<h2 class="page-title text-xl">RatingGroup</h2>
{#if hasDemo('rating-group', 'usage')}
	<div class="box gap-sm">
		<RatingGroup bind:value={rating} label="Rating" />
		<p class="text-muted text-sm">Rating: {rating}</p>
	</div>
{/if}
