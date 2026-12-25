<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luBell,
		luFiles,
		luFolder,
		luInbox,
		luPanelLeft,
		luRocket,
		luSettings,
		luUser
	} from '@fractaldesign/icons/lucide';
	import { SideNav } from '@fractaldesign/fractalsvelte-ui/side-nav';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/side-nav/api.md?raw';
	import comments from '../../../lib/components/side-nav/comments.md?raw';
	import demos from '../../../lib/components/side-nav/demos.md?raw';

	let railActive = $state('inbox');
	let flatActive = $state('profile');
	let railCollapsed = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Side Nav</h1>
	<p class="page-desc text-secondary">
		Vertical navigation rail with groups, badges, a collapsed icon mode and vertical roving focus.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Grouped Rail"
		description="Header and footer slots, two groups of icon links with badges, a separator and a current item."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<SideNav.Root bind:activeId={railActive} label="Workspace navigation" class="wmin-md">
				{#snippet header()}
					<span class="row ycenter gap-sm weight-600 text-primary px-sm py-xs">
						<Icon icon={luRocket} size={15} />
						Acme Studio
					</span>
				{/snippet}
				<SideNav.Group label="Workspace">
					<SideNav.Item value="inbox" label="Inbox" href="#inbox" badge="12">
						{#snippet leading()}
							<Icon icon={luInbox} size={15} />
						{/snippet}
					</SideNav.Item>
					<SideNav.Item value="projects" label="Projects" href="#projects">
						{#snippet leading()}
							<Icon icon={luFolder} size={15} />
						{/snippet}
						{#snippet trailing()}
							<span>24</span>
						{/snippet}
					</SideNav.Item>
					<SideNav.Item value="files" label="Files" href="#files" disabled>
						{#snippet leading()}
							<Icon icon={luFiles} size={15} />
						{/snippet}
					</SideNav.Item>
				</SideNav.Group>
				<SideNav.Separator />
				<SideNav.Group>
					<SideNav.GroupHeading>Account</SideNav.GroupHeading>
					<SideNav.Item value="profile" label="Profile" href="#profile">
						{#snippet leading()}
							<Icon icon={luUser} size={15} />
						{/snippet}
					</SideNav.Item>
					<SideNav.Item value="settings" label="Settings" href="#settings">
						{#snippet leading()}
							<Icon icon={luSettings} size={15} />
						{/snippet}
					</SideNav.Item>
				</SideNav.Group>
				{#snippet footer()}
					<span class="row ycenter gap-sm px-sm py-xs text-xs text-muted">
						<Icon icon={luBell} size={13} />
						Free plan
					</span>
				{/snippet}
			</SideNav.Root>
			<p class="text-xs font-mono text-secondary">activeId: {railActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="collapsed"
		demos={demos}
		title="Collapsed Icon Rail"
		description="Bind the collapsed state to a toggle; labels move to sr-only text and native titles."
		align="top"
	>
		{#snippet controls()}
			<button
				type="button"
				class="btn outline h-bs mincurved px-sm text-sm pointer focus-ring"
				onclick={() => (railCollapsed = !railCollapsed)}
			>
				<Icon icon={luPanelLeft} size={14} />
				{railCollapsed ? 'Expand' : 'Collapse'}
			</button>
		{/snippet}
		<div class="box gap-sm wfull min0">
			<SideNav.Root
				bind:activeId={flatActive}
				bind:collapsed={railCollapsed}
				label="Collapsed navigation"
				class={[railCollapsed ? 'wmin-xs' : 'wmin-md']}
			>
				<SideNav.Item value="profile" label="Profile" href="#profile">
					{#snippet leading()}
						<Icon icon={luUser} size={16} />
					{/snippet}
				</SideNav.Item>
				<SideNav.Item value="projects" label="Projects" href="#projects" badge="9">
					{#snippet leading()}
						<Icon icon={luFolder} size={16} />
					{/snippet}
				</SideNav.Item>
				<SideNav.Item value="settings" label="Settings" href="#settings">
					{#snippet leading()}
						<Icon icon={luSettings} size={16} />
					{/snippet}
				</SideNav.Item>
			</SideNav.Root>
			<p class="text-xs font-mono text-secondary">
				collapsed: {String(railCollapsed)} · activeId: {flatActive}
			</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="keyboard"
		demos={demos}
		title="Roving vs Tab-Through"
		description="ArrowUp and ArrowDown walk the rail with one tab stop; the lower rail sets roving to false and disables the whole list."
		align="top"
	>
		<div class="box gap-md wfull min0">
			<SideNav.Root label="Roving rail" class="wmin-md">
				<SideNav.Item value="a" label="Overview" href="#a" active />
				<SideNav.Item value="b" label="Activity" href="#b" />
				<SideNav.Item value="c" label="Insights" href="#c" disabled />
				<SideNav.Item value="d" label="Members" href="#d" />
			</SideNav.Root>
			<p class="text-xs text-muted">
				Focus Overview, then press ArrowDown, ArrowUp, Home or End. Disabled rows are skipped
				and only one item is reachable with Tab.
			</p>
			<div class="bt-sub pt-md">
				<SideNav.Root label="Tab-through rail" roving={false} disabled class="wmin-md">
					<SideNav.Item value="e" label="Locked first" href="#e" active />
					<SideNav.Item value="f" label="Locked second" href="#f" />
				</SideNav.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
