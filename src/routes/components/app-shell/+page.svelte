<script lang="ts">
	import { luBell, luFileText, luLayers, luMenu, luPanelLeft, luSearch } from '@fractaldesign/icons/lucide';
	import { AppShell } from '@fractaldesign/fractalsvelte-ui/app-shell';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/app-shell/api.md?raw';
	import comments from '../../../lib/components/app-shell/comments.md?raw';
	import demos from '../../../lib/components/app-shell/demos.md?raw';

	const NAV = ['Overview', 'Documents', 'Archive'] as const;
	const OUTLINE = ['Introduction', 'Layout contract', 'Keyboard'] as const;

	let railOpen = $state(true);
</script>

<header class="page-header">
	<h1 class="page-title">App Shell</h1>
	<p class="page-desc text-secondary">Full-page frame with a banner, rails, main area and footer on the layout-shell recipe.</p>
</header>

<article class="page-content">
	<PreviewStage demo="canonical" demos={demos} title="Canonical shell" description="Header, left rail, main area and footer, each its own landmark." align="top">
		<div class="wfull elevated modern overflow-hidden min0">
			<AppShell.Root class="wfull">
				<AppShell.Header>
					<span class="row ycenter gap-sm weight-600">
						<Icon.Root icon={luLayers} size="h-sm" tone="info" />
						Atlas
					</span>
				</AppShell.Header>
				<AppShell.Body>
					<AppShell.Sidebar>
						<span class="nav-header text-muted tt-u ls-wide-bs">Workspace</span>
						{#each NAV as item (item)}
							<span class="nav-link pad-xs">{item}</span>
						{/each}
					</AppShell.Sidebar>
					<AppShell.Main gap="gap-md">
						<h2 class="page-heading text-primary">Overview</h2>
						<p class="text-secondary">The rails and the header stick against the shell, so the main area scrolls on its own.</p>
					</AppShell.Main>
				</AppShell.Body>
				<AppShell.Footer>
					<span class="text-muted">3 documents</span>
					<span class="text-muted">Synced</span>
				</AppShell.Footer>
			</AppShell.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="collapsible-rails" demos={demos} title="Collapsible rail" description="bind:sidebarOpen drives a rail toggle; Escape closes it." align="top">
		{#snippet controls()}
			<Button.Root size="h-sm" variant="ghost" onclick={() => (railOpen = !railOpen)}>
				<Icon.Root icon={luPanelLeft} size="h-sm" />
				{railOpen ? 'Hide rail' : 'Show rail'}
			</Button.Root>
		{/snippet}
		<div class="wfull elevated modern overflow-hidden min0">
			<AppShell.Root bind:sidebarOpen={railOpen} class="wfull">
				<AppShell.Header>
					<span class="row ycenter gap-sm">
						<Button.Root size="h-sm" variant="ghost" iconOnly onclick={() => (railOpen = !railOpen)}>
							<Icon.Root icon={luMenu} size="h-sm" label="Toggle sidebar" />
						</Button.Root>
						<span class="weight-600">Atlas</span>
					</span>
				</AppShell.Header>
				<AppShell.Body>
					<AppShell.Sidebar collapsible>
						{#each NAV as item (item)}
							<span class="nav-link pad-xs">{item}</span>
						{/each}
					</AppShell.Sidebar>
					<AppShell.Main gap="gap-md">
						<p class="text-secondary">A collapsible rail disappears at every width while the shell is closed, not only under the breakpoint.</p>
					</AppShell.Main>
				</AppShell.Body>
			</AppShell.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="dual-rails" demos={demos} title="Dual rails" description="Navigation rail plus a table-of-contents rail on a clamped shell." align="top">
		<div class="wfull elevated modern overflow-hidden min0">
			<AppShell.Root clamped class="wfull">
				<AppShell.Header>
					<span class="weight-600">Atlas</span>
					<span class="row ycenter gap-sm text-muted">
						<Icon.Root icon={luSearch} size="h-sm" />
						Search
					</span>
					<Icon.Root icon={luBell} size="h-sm" label="Notifications" />
				</AppShell.Header>
				<AppShell.Body gap="gap-lg">
					<AppShell.Sidebar>
						{#each NAV as item (item)}
							<span class="nav-link pad-xs">{item}</span>
						{/each}
					</AppShell.Sidebar>
					<AppShell.Main gap="gap-md">
						<h2 class="page-heading text-primary">Layout contract</h2>
						<p class="text-secondary">Both rails stick under the header while the centre keeps its own gutter.</p>
					</AppShell.Main>
					<AppShell.Sidebar side="right">
						{#each OUTLINE as step (step)}
							<span class="toc-link">{step}</span>
						{/each}
					</AppShell.Sidebar>
				</AppShell.Body>
			</AppShell.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="contained" demos={demos} title="Contained shell" description="A fit shell inside a bounded panel, with Header.Root as the top strip." align="top">
		<div class="wfull max-h-lg overflow-hidden elevated modern min0">
			<AppShell.Root fit surface="main" class="wfull">
				<Header.Root size="h-md" gap="gap-sm">
					<Header.Leading>
						<Icon.Root icon={luFileText} size="h-sm" tone="info" />
						<span class="weight-600">Report</span>
					</Header.Leading>
					<Header.Title level={3} text="Q4 rollup" align="center" />
					<Header.Trailing>
						<Icon.Root icon={luBell} size="h-sm" />
					</Header.Trailing>
				</Header.Root>
				<AppShell.Body>
					<AppShell.Main scroll pad="pad-md" gap="gap-sm">
						<p class="text-secondary">With `fit` the shell fills its host box instead of the viewport, which is what a docked panel or a window pane needs.</p>
						<p class="text-secondary">The rails, when present, take the host height too.</p>
					</AppShell.Main>
				</AppShell.Body>
				<AppShell.Footer textSize="text-xs">
					<span class="text-muted">Saved locally</span>
				</AppShell.Footer>
			</AppShell.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
