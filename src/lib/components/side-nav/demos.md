# SideNav demos

Every entry is one `PreviewStage` on `/components/side-nav`, tagged `demo="<id>"`.

- `basic` — grouped rail with header and footer slots, icons, badges and a current item.

```svelte
<script>
	import { SideNav } from '@fractaldesign/fractalsvelte-ui/side-nav';

	let activeId = $state('inbox');
</script>

<SideNav.Root bind:activeId label="Workspace navigation">
	{#snippet header()}<span class="weight-600">Acme Studio</span>{/snippet}
	<SideNav.Group label="Workspace">
		<SideNav.Item value="inbox" label="Inbox" href="#inbox" badge="12" active />
		<SideNav.Item value="projects" label="Projects" href="#projects" />
		<SideNav.Item value="files" label="Files" href="#files" disabled />
	</SideNav.Group>
	<SideNav.Separator />
	<SideNav.Group>
		<SideNav.GroupHeading>Account</SideNav.GroupHeading>
		<SideNav.Item value="settings" label="Settings" href="#settings" />
	</SideNav.Group>
	{#snippet footer()}<span class="text-xs text-muted">Free plan</span>{/snippet}
</SideNav.Root>
```

- `collapsed` — bindable icon-rail mode toggled from the header, with announced labels and titles.

```svelte
<script>
	import { SideNav } from '@fractaldesign/fractalsvelte-ui/side-nav';

	let collapsed = $state(false);
	let activeId = $state('profile');
</script>

<button type="button" onclick={() => (collapsed = !collapsed)}>
	{collapsed ? 'Expand' : 'Collapse'}
</button>
<SideNav.Root bind:activeId bind:collapsed label="Collapsed navigation">
	<SideNav.Item value="profile" label="Profile" href="#profile" />
	<SideNav.Item value="projects" label="Projects" href="#projects" badge="9" />
	<SideNav.Item value="settings" label="Settings" href="#settings" />
</SideNav.Root>
```

- `keyboard` — vertical roving focus notes beside a `roving={false}` rail with disabled items and a separator.

```svelte
<script>
	import { SideNav } from '@fractaldesign/fractalsvelte-ui/side-nav';
</script>

<SideNav.Root label="Roving rail">
	<SideNav.Item value="a" label="Overview" href="#a" active />
	<SideNav.Item value="b" label="Activity" href="#b" />
	<SideNav.Item value="c" label="Insights" href="#c" disabled />
</SideNav.Root>
<SideNav.Root label="Tab-through rail" roving={false} disabled>
	<SideNav.Item value="e" label="Locked first" href="#e" active />
	<SideNav.Separator />
	<SideNav.Item value="f" label="Locked second" href="#f" />
</SideNav.Root>
```
