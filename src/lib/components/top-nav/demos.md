# TopNav demos

Every entry is one `PreviewStage` on `/components/top-nav`, tagged `demo="<id>"`.

- `underline` — default bar with brand and actions slots, an underline-styled current link and a badge.

```svelte
<script>
	import { TopNav } from '@fractaldesign/fractalsvelte-ui/top-nav';
</script>

<TopNav.Root label="Site navigation" activeId="dashboard">
	<TopNav.Link value="dashboard" label="Dashboard" href="#dashboard" />
	<TopNav.Link value="reports" label="Reports" href="#reports" badge="4" />
	<TopNav.Link value="archive" label="Archive" href="#archive" disabled />
	{#snippet brand()}
		<span class="weight-600 text-primary">Fractalsvelte</span>
	{/snippet}
	{#snippet actions()}
		<button type="button" class="btn outline h-bs mincurved px-sm text-sm pointer focus-ring">
			Settings
		</button>
	{/snippet}
</TopNav.Root>
```

- `pills` — pill variant with bound `activeId` readout, uppercase labels and leading icons.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luLayers, luSettings, luStar } from '@fractaldesign/icons/lucide';
	import { TopNav } from '@fractaldesign/fractalsvelte-ui/top-nav';

	let activeId = $state('projects');
</script>

<TopNav.Root bind:activeId label="Workspace navigation" variant="pill" uppercase textSize="text-sm">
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

<p>activeId: {activeId}</p>
```

- `keyboard` — roving focus contract demo next to a `roving={false}` bar with natural per-link tab stops.

```svelte
<script>
	import { TopNav } from '@fractaldesign/fractalsvelte-ui/top-nav';

	let activeId = $state('home');
</script>

<TopNav.Root bind:activeId label="Roving demo" gap="gap-sm">
	<TopNav.Link value="home" label="Home" href="#home" />
	<TopNav.Link value="team" label="Team" href="#team" />
	<TopNav.Link value="docs" label="Docs" href="#docs" disabled />
</TopNav.Root>

<TopNav.Root label="Tab-through demo" variant="plain" roving={false} gap="gap-sm">
	<TopNav.Link value="overview" label="Overview" href="#overview" active />
	<TopNav.Link value="activity" label="Activity" href="#activity" />
	<TopNav.Link value="members" label="Members" href="#members" />
</TopNav.Root>
```
