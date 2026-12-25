<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBook, luFileText, luFolder } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { NavigationMenu } from '@fractaldesign/fractalsvelte-ui/navigation-menu';
	import { OVERLAY_SURFACES, type OverlaySurface } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/navigation-menu/api.md?raw';
	import comments from '../../../lib/components/navigation-menu/comments.md?raw';
	import demos from '../../../lib/components/navigation-menu/demos.md?raw';

	let activeDirect = $state('overview');
	let controlledValue = $state('');
	let activeSurface = $state<OverlaySurface>('elevated');
	let lastNavChoice = $state('Overview');
</script>

<header class="page-header">
	<h1 class="page-title">Navigation Menu</h1>
	<p class="page-desc text-secondary">
		Accessible site navigation bar with hoverable viewport panels, active link states, and zero
		layout shift.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="site-header"
		demos={demos}
		title="Site Header"
		description="Hover or click top-level triggers to open rich dropdown panels inside a non-shifting viewport."
		stageHeight="sm"
	>
		<NavigationMenu.Root>
			<NavigationMenu.List>
				<NavigationMenu.Item value="getting-started">
					<NavigationMenu.Trigger>Getting Started</NavigationMenu.Trigger>
					<NavigationMenu.Content width="width-md">
						<div class="grid-2 gap-sm">
							<NavigationMenu.Link
								href="#install"
								onSelect={(e) => {
									e.preventDefault();
									lastNavChoice = 'Installation';
								}}
							>
								<div class="row ycenter gap-sm weight-600 text-primary">
									<Icon icon={luBook} size={14} />
									<span>Installation</span>
								</div>
								<span class="text-xs text-secondary">Peer setup and registry imports.</span>
							</NavigationMenu.Link>

							<NavigationMenu.Link
								href="#tokens"
								onSelect={(e) => {
									e.preventDefault();
									lastNavChoice = 'Token Reference';
								}}
							>
								<div class="row ycenter gap-sm weight-600 text-primary">
									<Icon icon={luFileText} size={14} />
									<span>Token Reference</span>
								</div>
								<span class="text-xs text-secondary">Sizes, shapes, surfaces, and tones.</span>
							</NavigationMenu.Link>
						</div>
					</NavigationMenu.Content>
				</NavigationMenu.Item>

				<NavigationMenu.Item value="primitives">
					<NavigationMenu.Trigger>Primitives</NavigationMenu.Trigger>
					<NavigationMenu.Content width="width-md">
						<div class="grid-2 gap-sm">
							<NavigationMenu.Link
								href="#overlays"
								onSelect={(e) => {
									e.preventDefault();
									lastNavChoice = 'Overlays';
								}}
							>
								<div class="row ycenter gap-sm weight-600 text-primary">
									<Icon icon={luFolder} size={14} />
									<span>Overlays</span>
								</div>
								<span class="text-xs text-secondary">Dialogs, popovers, and tooltips.</span>
							</NavigationMenu.Link>

							<NavigationMenu.Link
								href="#menus"
								onSelect={(e) => {
									e.preventDefault();
									lastNavChoice = 'Menus & Toolbars';
								}}
							>
								<div class="row ycenter gap-sm weight-600 text-primary">
									<Icon icon={luFolder} size={14} />
									<span>Menus</span>
								</div>
								<span class="text-xs text-secondary">Dropdown, context, and bar menus.</span>
							</NavigationMenu.Link>
						</div>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>

			<NavigationMenu.Viewport />
		</NavigationMenu.Root>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Viewport Surfaces"
		description="Switch the floating NavigationMenu.Viewport surface treatment cleanly across all four recipes."
		stageHeight="sm"
	>
		{#snippet controls()}
			<div class="row wrap ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<Button.Root
						variant={surface === activeSurface ? 'primary' : 'outline'}
						size="h-sm"
						onclick={() => (activeSurface = surface)}
					>
						{surface}
					</Button.Root>
				{/each}
			</div>
		{/snippet}

		<NavigationMenu.Root>
			<NavigationMenu.List>
				<NavigationMenu.Item value="surface-preview">
					<NavigationMenu.Trigger>Preview ({activeSurface})</NavigationMenu.Trigger>
					<NavigationMenu.Content width="width-sm">
						<NavigationMenu.Link href="#surface-card" onSelect={(e) => e.preventDefault()}>
							<span class="weight-600 text-primary">Surface: {activeSurface}</span>
							<span class="text-xs text-secondary">
								Rendered via Fractalstyler's .{activeSurface} overlay container class.
							</span>
						</NavigationMenu.Link>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>

			<NavigationMenu.Viewport surface={activeSurface} />
		</NavigationMenu.Root>
	</PreviewStage>

	<PreviewStage
		demo="direct-links-and-active"
		demos={demos}
		title="Direct Links & Active State"
		description="Standalone NavigationMenu.Link items showing aria-current active background styling."
		align="top"
	>
		<div class="box gap-md xcenter">
			<NavigationMenu.Root>
				<NavigationMenu.List>
					{#each ['overview', 'components', 'tokens', 'changelog'] as slug (slug)}
						<NavigationMenu.Item value={slug}>
							<NavigationMenu.Link
								href="#{slug}"
								active={activeDirect === slug}
								onSelect={(e) => {
									e.preventDefault();
									activeDirect = slug;
									lastNavChoice = slug;
								}}
							>
								<span class="weight-500">{slug}</span>
							</NavigationMenu.Link>
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>
			</NavigationMenu.Root>

			<div class="row ycenter gap-sm text-xs font-mono text-secondary">
				<span>active: {activeDirect}</span>
				<span>last clicked: {lastNavChoice}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Controlled Navigation"
		description="Programmatically switch open panels or close the viewport using bind:value."
		stageHeight="sm"
	>
		{#snippet controls()}
			<div class="row wrap ycenter gap-sm">
				<Button.Root
					variant={controlledValue === 'docs' ? 'primary' : 'outline'}
					size="h-sm"
					onclick={() => (controlledValue = 'docs')}
				>
					Open Docs
				</Button.Root>
				<Button.Root
					variant={controlledValue === 'api' ? 'primary' : 'outline'}
					size="h-sm"
					onclick={() => (controlledValue = 'api')}
				>
					Open API
				</Button.Root>
				<Button.Root
					variant="outline"
					size="h-sm"
					onclick={() => (controlledValue = '')}
				>
					Close
				</Button.Root>
			</div>
		{/snippet}

		<NavigationMenu.Root bind:value={controlledValue}>
			<NavigationMenu.List>
				<NavigationMenu.Item value="docs">
					<NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
					<NavigationMenu.Content width="width-sm">
						<NavigationMenu.Link href="#docs-panel" onSelect={(e) => e.preventDefault()}>
							<span class="weight-600 text-primary">Documentation Guide</span>
							<span class="text-xs text-secondary">Controlled value: "docs"</span>
						</NavigationMenu.Link>
					</NavigationMenu.Content>
				</NavigationMenu.Item>

				<NavigationMenu.Item value="api">
					<NavigationMenu.Trigger>API</NavigationMenu.Trigger>
					<NavigationMenu.Content width="width-sm">
						<NavigationMenu.Link href="#api-panel" onSelect={(e) => e.preventDefault()}>
							<span class="weight-600 text-primary">API Reference</span>
							<span class="text-xs text-secondary">Controlled value: "api"</span>
						</NavigationMenu.Link>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>

			<NavigationMenu.Viewport />
		</NavigationMenu.Root>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
