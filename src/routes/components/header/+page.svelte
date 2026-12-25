<script lang="ts">
	import { luChevronDown, luCommand, luSearch, luSparkles, luUser } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/header/api.md?raw';
	import comments from '../../../lib/components/header/comments.md?raw';
	import demos from '../../../lib/components/header/demos.md?raw';

	const SURFACES = ['surface', 'panel', 'main', 'vacant'] as const;
	const SIZES = ['h-sm', 'h-md', 'h-bs', 'h-lg'] as const;
</script>

<header class="page-header">
	<h1 class="page-title">Header</h1>
	<p class="page-desc text-secondary">One app strip with a leading group, a flexible title and a trailing action group.</p>
</header>

<article class="page-content">
	<PreviewStage demo="anatomy" demos={demos} title="Anatomy" description="Brand on the left, title in the middle, actions pushed to the far edge." align="top">
		<div class="box gap-md wfull elevated modern overflow-hidden">
			<Header.Root sticky={false}>
				<Header.Leading>
					<Icon.Root icon={luSparkles} size="h-sm" tone="info" />
					<span class="weight-700">Atlas</span>
				</Header.Leading>
				<Header.Title level={2} text="Documents" />
				<Header.Trailing>
					<Button.Root size="h-sm" variant="ghost" iconOnly>
						<Icon.Root icon={luSearch} size="h-sm" label="Search" />
					</Button.Root>
					<Button.Root size="h-sm" variant="secondary">
						<Icon.Root icon={luUser} size="h-sm" />
						Account
					</Button.Root>
				</Header.Trailing>
			</Header.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="The four surface recipes, each with and without the hairline." align="top">
		<div class="box gap-md wfull elevated overflow-hidden">
			{#each SURFACES as surface (surface)}
				<div class="box min0">
					<Header.Root {surface} bordered size="h-md" textSize="text-sm">
						<Header.Leading>
							<Icon.Root icon={luCommand} size="h-xs" />
							<span class="weight-600">{surface}</span>
						</Header.Leading>
						<Header.Trailing flush={false}>
							<span class="text-muted text-xs">bb-sub</span>
						</Header.Trailing>
					</Header.Root>
					<Header.Root {surface} bordered={false} size="h-md" textSize="text-sm">
						<Header.Leading>
							<Icon.Root icon={luCommand} size="h-xs" />
							<span class="weight-600">{surface}</span>
						</Header.Leading>
						<Header.Trailing flush={false}>
							<span class="text-muted text-xs">no border</span>
						</Header.Trailing>
					</Header.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Height steps, with the title and zone gaps following." align="top">
		<div class="box gap-md wfull elevated modern overflow-hidden">
			{#each SIZES as size (size)}
				<Header.Root {size} bordered={false} textSize="text-sm">
					<Header.Leading gap="gap-xs">
						<Icon.Root icon={luSparkles} size="h-xs" />
						<span class="weight-600">{size}</span>
					</Header.Leading>
					<Header.Title level={3} text="Rollup" align="center" weight="bold" />
					<Header.Trailing gap="gap-xs">
						<span class="text-muted text-xs">3 tabs</span>
					</Header.Trailing>
				</Header.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="rich-title" demos={demos} title="Rich title" description="A title body with an icon, a second meta line and a disclosure affordance." align="top">
		<div class="box gap-md wfull elevated modern overflow-hidden">
			<Header.Root sticky={false} pad="pad-none" align="center">
				<Header.Leading class="pad-md">
					<Icon.Root icon={luSparkles} size="h-bs" tone="info" />
				</Header.Leading>
				<Header.Title level={2} truncate={false} textSize="text-md">
					{#snippet children()}
						<span class="box min0">
							<span class="row ycenter gap-xs weight-600">
								Quarterly rollup
								<Icon.Root icon={luChevronDown} size="h-xs" tone="neutral" />
							</span>
							<span class="text-xs text-muted lh11">Atlas / Finance / updated a minute ago</span>
						</span>
					{/snippet}
				</Header.Title>
				<Header.Trailing class="pad-md">
					<Button.Root size="h-sm" variant="outline">
						Share
					</Button.Root>
				</Header.Trailing>
			</Header.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
