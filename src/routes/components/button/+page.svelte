<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luPlus, luTrash2 } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { CONTROL_SHAPES, SIZES, TONES, VARIANTS } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/button/api.md?raw';
	import comments from '../../../lib/components/button/comments.md?raw';
	import demos from '../../../lib/components/button/demos.md?raw';

	let pendingLogs = $state<string[]>([]);
	let deployCount = $state(0);

	async function runAsyncDeploy() {
		deployCount += 1;
		const id = deployCount;
		pendingLogs = [`[${id}] Starting production deployment…`, ...pendingLogs].slice(0, 12);
		await new Promise((resolve) => setTimeout(resolve, 1200));
		pendingLogs = [`[${id}] Deployment live (data-pending cleared).`, ...pendingLogs].slice(0, 12);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Button</h1>
	<p class="page-desc text-secondary">
		Accessible button and link built on Bits UI with Fractalstyler variants, sizes, shapes, tones,
		and a Promise-aware loading lock.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="variants"
		demos={demos}
		title="Variants"
		description="All 11 variants."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each VARIANTS as variant (variant)}
				<Button.Root {variant}>{variant}</Button.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Every height step, h-xs to h-3xl." align="top">
		<div class="row wrap xcenter ycenter gap-md">
			{#each SIZES as size (size)}
				<Button.Root {size}>{size}</Button.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="shapes" demos={demos} title="Shapes" description="Every corner shape." align="top">
		<div class="row wrap xcenter ycenter gap-md">
			{#each CONTROL_SHAPES as shape (shape)}
				<Button.Root {shape}>{shape}</Button.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="All 5 status tones: neutral, info, success, warning, and danger."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each TONES as tone (tone)}
				<Button.Root {tone}>{tone}</Button.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Enabled and disabled buttons for each variant."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-md">
				{#each VARIANTS as variant (variant)}
					<Button.Root {variant}>{variant}</Button.Root>
				{/each}
			</div>
			<div class="row wrap xcenter ycenter gap-md">
				{#each VARIANTS as variant (variant)}
					<Button.Root {variant} disabled>{variant}</Button.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="anchor"
		demos={demos}
		title="Anchor"
		description="Passing href renders the button as a link."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<Button.Root href="/components/dialog">Go to Dialog</Button.Root>
			<Button.Root href="/components/tabs" variant="outline">Go to Tabs</Button.Root>
			<Button.Root href="/components/switch" variant="link">Go to Switch</Button.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="loading-lock"
		demos={demos}
		title="Loading lock"
		description="When onclick returns a Promise, the button locks until it settles."
		logs={pendingLogs}
		align="top"
	>
		<Button.Root variant="themed" onclick={runAsyncDeploy}>Publish Package</Button.Root>
	</PreviewStage>

	<PreviewStage
		demo="groups"
		demos={demos}
		title="Groups"
		description="Button.Group in horizontal and vertical orientation."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<Button.Group orientation="horizontal">
				<Button.Root variant="outline">Left</Button.Root>
				<Button.Root variant="outline">Middle</Button.Root>
				<Button.Root variant="outline">Right</Button.Root>
			</Button.Group>
			<Button.Group orientation="vertical">
				<Button.Root variant="secondary">Top</Button.Root>
				<Button.Root variant="secondary">Center</Button.Root>
				<Button.Root variant="secondary">Bottom</Button.Root>
			</Button.Group>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="icon-buttons"
		demos={demos}
		title="Icon buttons"
		description="Square iconOnly buttons across sizes and variants."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-md">
				{#each SIZES as size (size)}
					<Button.Root iconOnly {size} variant="outline" aria-label="Add item">
						<Icon icon={luPlus} />
					</Button.Root>
				{/each}
			</div>
			<div class="row wrap xcenter ycenter gap-md">
				<Button.Root iconOnly aria-label="Add item"><Icon icon={luPlus} /></Button.Root>
				<Button.Root iconOnly variant="secondary" aria-label="Approve">
					<Icon icon={luCheck} />
				</Button.Root>
				<Button.Root iconOnly variant="ghost" aria-label="Add item"><Icon icon={luPlus} /></Button.Root>
				<Button.Root iconOnly variant="danger" aria-label="Delete item">
					<Icon icon={luTrash2} />
				</Button.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
