<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luBell, luHouse, luInbox, luSearch, luUser } from '@fractaldesign/icons/lucide';
	import { BottomNav } from '@fractaldesign/fractalsvelte-ui/bottom-nav';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/bottom-nav/api.md?raw';
	import comments from '../../../lib/components/bottom-nav/comments.md?raw';
	import demos from '../../../lib/components/bottom-nav/demos.md?raw';

	let barActive = $state('home');
	let toneActive = $state('inbox');
</script>

<header class="page-header">
	<h1 class="page-title">Bottom Nav</h1>
	<p class="page-desc text-secondary">
		Mobile bottom tab bar with icon-over-caption items, badges and horizontal roving focus.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Tab Bar"
		description="Spread distribution with glyph icons and a bound active value; the bar is placed by the caller, not pinned."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<BottomNav.Root bind:activeId={barActive} label="App navigation">
				<BottomNav.Item value="home" label="Home" href="#home">
					{#snippet icon()}
						<Icon icon={luHouse} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="search" label="Search" href="#search">
					{#snippet icon()}
						<Icon icon={luSearch} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="inbox" label="Inbox" href="#inbox">
					{#snippet icon()}
						<Icon icon={luInbox} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="profile" label="Profile" href="#profile">
					{#snippet icon()}
						<Icon icon={luUser} size={18} />
					{/snippet}
				</BottomNav.Item>
			</BottomNav.Root>
			<p class="text-xs font-mono text-secondary">activeId: {barActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="badges"
		demos={demos}
		title="Badges & Disabled Tab"
		description="Danger badge on the message count, neutral badge on alerts, an inert tab skipped by the arrows."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<BottomNav.Root bind:activeId={toneActive} label="Alert navigation">
				<BottomNav.Item value="inbox" label="Inbox" href="#inbox" badge="12" badgeTone="danger">
					{#snippet icon()}
						<Icon icon={luInbox} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="alerts" label="Alerts" href="#alerts" badge="3">
					{#snippet icon()}
						<Icon icon={luBell} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="archive" label="Archive" href="#archive" disabled>
					{#snippet icon()}
						<Icon icon={luHouse} size={18} />
					{/snippet}
				</BottomNav.Item>
				<BottomNav.Item value="me" href="#me">
					{#snippet icon()}
						<Icon icon={luUser} size={18} />
					{/snippet}
					<span class="text-xs text-muted">You</span>
				</BottomNav.Item>
			</BottomNav.Root>
			<p class="text-xs font-mono text-secondary">activeId: {toneActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="non-roving"
		demos={demos}
		title="Centred Tab-Through Bar"
		description="roving set to false gives every tab its own tab stop; distribution centres the group."
		align="top"
	>
		<BottomNav.Root label="Centred navigation" distribution="center" roving={false} gap="gap-bs">
			<BottomNav.Item value="recent" label="Recent" active />
			<BottomNav.Item value="saved" label="Saved" />
			<BottomNav.Item value="shared" label="Shared" />
		</BottomNav.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
