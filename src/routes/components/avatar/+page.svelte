<script lang="ts">
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
	import { CONTROL_SHAPES, SIZES, TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/avatar/api.md?raw';
	import comments from '../../../lib/components/avatar/comments.md?raw';
	import demos from '../../../lib/components/avatar/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Avatar</h1>
	<p class="page-desc text-secondary">
		User portrait with automatic image load tracking and styled initials fallback.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="image-and-fallback"
		demos={demos}
		title="Image & Fallback"
		description="Loaded portrait, delayed reveal with initial fallback, and broken-source initials fallback."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			<div class="box gap-sm xcenter">
				<Avatar.Root>
					<Avatar.Image src="/avatar-demo.png" alt="Demo portrait" />
					<Avatar.Fallback>RT</Avatar.Fallback>
				</Avatar.Root>
				<span class="text-xs text-secondary">Loaded image</span>
			</div>

			<div class="box gap-sm xcenter">
				<Avatar.Root delayMs={450}>
					<Avatar.Image src="/avatar-demo.png" alt="Delayed demo portrait" />
					<Avatar.Fallback>DL</Avatar.Fallback>
				</Avatar.Root>
				<span class="text-xs text-secondary">Delayed (450ms)</span>
			</div>

			<div class="box gap-sm xcenter">
				<Avatar.Root>
					<Avatar.Image src="/missing-avatar.png" alt="Missing portrait" />
					<Avatar.Fallback>UI</Avatar.Fallback>
				</Avatar.Root>
				<span class="text-xs text-secondary">Broken image fallback</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Every height step from h-xs to h-3xl."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each SIZES as size, index (size)}
				<div class="box gap-sm xcenter">
					<Avatar.Root {size}>
						<Avatar.Fallback textSize={index >= 5 ? 'text-md' : 'text-xs'}>
							{index + 1}
						</Avatar.Fallback>
					</Avatar.Root>
					<span class="text-xs font-mono text-secondary">{size}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes"
		demos={demos}
		title="Shapes"
		description="Every corner radius preset from rect to round."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each CONTROL_SHAPES as shape (shape)}
				<div class="box gap-sm xcenter">
					<Avatar.Root {shape}>
						<Avatar.Image src="/avatar-demo.png" alt={`${shape} avatar`} />
						<Avatar.Fallback>RT</Avatar.Fallback>
					</Avatar.Root>
					<span class="text-xs font-mono text-secondary">{shape}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="Fallback initials rendered across all five status tones."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			{#each TONES as tone (tone)}
				<div class="box gap-sm xcenter">
					<Avatar.Root {tone}>
						<Avatar.Fallback>{tone.slice(0, 2).toUpperCase()}</Avatar.Fallback>
					</Avatar.Root>
					<span class="text-xs font-mono text-secondary">{tone}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
