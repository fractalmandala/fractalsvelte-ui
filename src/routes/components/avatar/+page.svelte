<script lang="ts">
	import { Avatar, axisProp, demoValues, hasDemo } from '#lib';

</script>

<h2 class="page-title text-xl">Avatar</h2>
<div class="box gap-md">
	{#if hasDemo('avatar', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('avatar', 'size') as size (size)}
					<Avatar fallback="AM" {...axisProp('avatar', 'size', size)} />
				{/each}
				<Avatar fallback="JD" src="data:," alt="Jane Doe" />
			</div>
		</div>
	{/if}
	{#if hasDemo('avatar', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('avatar', 'shape') as shape (shape)}
					<Avatar fallback="AM" {...axisProp('avatar', 'size', 'h-lg')} {...axisProp('avatar', 'shape', shape)} />
				{/each}
			</div>
		</div>
	{/if}
</div>
