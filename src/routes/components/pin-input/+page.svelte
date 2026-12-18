<script lang="ts">
	import { axisProp, demoValues, hasDemo, PinInput } from '#lib';

	let code = $state('');
	let completed = $state('');
</script>

<h2 class="page-title text-xl">PinInput</h2>
<div class="box gap-lg">
	{#if hasDemo('pin-input', 'usage')}
		<div class="box gap-xs">
			<PinInput bind:value={code} length={4} label="Verification code" onComplete={(v) => (completed = v)} />
			<p class="text-muted text-sm">Value: {code || '—'} · Completed: {completed || 'no'}</p>
		</div>
	{/if}

	{#if hasDemo('pin-input', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('pin-input', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<PinInput {...axisProp('pin-input', 'size', size)} length={4} label={size} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('pin-input', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('pin-input', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<PinInput {...axisProp('pin-input', 'shape', shape)} length={4} label={shape} />
				</div>
			{/each}
		</div>
	{/if}
</div>
