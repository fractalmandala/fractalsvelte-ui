<script lang="ts">
	import { Breadcrumb, hasDemo } from '#lib';
</script>

<h2 class="page-title text-xl">Breadcrumb</h2>
{#if hasDemo('breadcrumb', 'usage')}
	<Breadcrumb
		items={[
			{ label: 'Home', href: '/' },
			{ label: 'Components', href: '/components/button' },
			{ label: 'Breadcrumb' }
		]}
	/>
{/if}
