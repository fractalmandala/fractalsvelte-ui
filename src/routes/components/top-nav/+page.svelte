<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBell, luHouse, luLayers, luSettings, luStar } from '@fractaldesign/icons/lucide';
	import { TopNav } from '@fractaldesign/fractalsvelte-ui/top-nav';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/top-nav/api.md?raw';
	import comments from '../../../lib/components/top-nav/comments.md?raw';
	import demos from '../../../lib/components/top-nav/demos.md?raw';

	let pillActive = $state('projects');
	let rovingActive = $state('home');
</script>

<header class="page-header">
	<h1 class="page-title">Top Nav</h1>
	<p class="page-desc text-secondary">
		Horizontal application nav bar with roving focus, three current-link variants and brand and
		actions slots.
	</p>
</header>

<article class="page-content">
	{#snippet brandChip()}
		<span class="row ycenter gap-xs weight-600 text-primary">
			<Icon icon={luHouse} size={15} />
			Fractalsvelte
		</span>
	{/snippet}

	<PreviewStage
		demo="underline"
		demos={demos}
		title="Underline Bar"
		description="Default bar with a brand slot, a trailing actions slot and the underline current state."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<TopNav.Root label="Site navigation" activeId="dashboard">
				<TopNav.Link value="dashboard" label="Dashboard" href="#dashboard" />
				<TopNav.Link value="reports" label="Reports" href="#reports" badge="4" />
				<TopNav.Link value="archive" label="Archive" href="#archive" disabled />
				{#snippet brand()}
					{@render brandChip()}
				{/snippet}
				{#snippet actions()}
					<button type="button" class="btn outline h-bs mincurved px-sm text-sm pointer focus-ring">
						<Icon icon={luBell} size={14} />
					</button>
				{/snippet}
			</TopNav.Root>
			<div class="bt-sub bb-sub bg-surface px-md py-sm text-sm text-muted">
				Dashboard is current through the bound activeId; Archive is disabled.
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="pills"
		demos={demos}
		title="Pills, Icons & Uppercase"
		description="Pill variant with leading icons, uppercase labels and a bindable active value readout."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<TopNav.Root
				bind:activeId={pillActive}
				label="Workspace navigation"
				variant="pill"
				uppercase
				textSize="text-sm"
			>
				<TopNav.Link value="projects" label="Projects" href="#projects">
					{#snippet leading()}
						<Icon icon={luLayers} size={14} />
					{/snippet}
				</TopNav.Link>
				<TopNav.Link value="stars" label="Stars" href="#stars" badge="12">
					{#snippet leading()}
						<Icon icon={luStar} size={14} />
					{/snippet}
				</TopNav.Link>
				<TopNav.Link value="settings" label="Settings" href="#settings">
					{#snippet leading()}
						<Icon icon={luSettings} size={14} />
					{/snippet}
				</TopNav.Link>
			</TopNav.Root>
			<p class="text-xs font-mono text-secondary">activeId: {pillActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="keyboard"
		demos={demos}
		title="Roving Focus vs Tab-Through"
		description="The top bar keeps one tab stop; arrows, Home and End move between links. The bottom bar sets roving to false so every link is a tab stop."
		align="top"
	>
		<div class="box gap-md wfull min0">
			<TopNav.Root bind:activeId={rovingActive} label="Roving demo" gap="gap-sm">
				<TopNav.Link value="home" label="Home" href="#home" />
				<TopNav.Link value="team" label="Team" href="#team" />
				<TopNav.Link value="billing" label="Billing" href="#billing" />
				<TopNav.Link value="docs" label="Docs" href="#docs" disabled />
			</TopNav.Root>
			<p class="text-xs text-muted">
				Focus Home, then press ArrowRight, ArrowLeft, Home or End. Only one link is reachable
				with Tab; activeId: {rovingActive || 'none'}
			</p>
			<div class="bt-sub pt-md">
				<TopNav.Root label="Tab-through demo" variant="plain" roving={false} gap="gap-sm">
					<TopNav.Link value="overview" label="Overview" href="#overview" active />
					<TopNav.Link value="activity" label="Activity" href="#activity" />
					<TopNav.Link value="members" label="Members" href="#members" />
				</TopNav.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
