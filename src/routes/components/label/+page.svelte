<script lang="ts">
	import { hasDemo, Input, Label } from '#lib';
</script>

<h2 class="page-title text-xl">Label</h2>
{#if hasDemo('label', 'usage')}
	<div class="box gap-sm">
		<Label for="label-email">Email address</Label>
		<Input id="label-email" placeholder="you@example.com" aria-label="Email address" />
	</div>
{/if}
