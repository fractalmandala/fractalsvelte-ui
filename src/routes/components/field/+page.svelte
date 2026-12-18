<script lang="ts">
	import { Field, hasDemo, Input } from '#lib';

	let username = $state('');
	const taken = $derived(username === 'admin');
</script>

<h2 class="page-title text-xl">Field</h2>
{#if hasDemo('field', 'usage')}
	<div class="box gap-md">
		<Field id="f-desc" label="Display name" description="Shown next to your comments.">
			<Input id="f-desc" />
		</Field>
		<Field id="f-user" label="Username" error={taken ? 'That name is taken.' : undefined}>
			<Input id="f-user" bind:value={username} invalid={taken} />
		</Field>
	</div>
{/if}
