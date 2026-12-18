<script lang="ts">
	import { page } from '$app/state';
	import ComponentDocs from './ComponentDocs.svelte';

	let { children } = $props();

	const slug = $derived(page.url.pathname.split('/')[2]);
</script>

<section class="content-section narrow-full box gap-md">
	{@render children()}
	<ComponentDocs name={slug} />
	<p class="text-muted text-xs pt-md bt-sub">
		Every component also accepts universal <code>textSize</code>, <code>textColor</code>, <code>gap</code>, <code>pad</code>, and <code>class</code> props from fractalstyler where applicable.
	</p>
</section>
