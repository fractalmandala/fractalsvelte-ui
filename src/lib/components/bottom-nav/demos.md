# BottomNav demos

Every entry is one `PreviewStage` on `/components/bottom-nav`, tagged `demo="<id>"`.

- `basic` — mobile tab bar with glyph icons, captions and a bound active value.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luHouse, luInbox, luSearch } from '@fractaldesign/icons/lucide';
	import { BottomNav } from '@fractaldesign/fractalsvelte-ui/bottom-nav';

	let activeId = $state('home');
</script>

<BottomNav.Root bind:activeId label="App navigation">
	<BottomNav.Item value="home" label="Home" href="#home">
		{#snippet icon()}<Icon icon={luHouse} size={18} />{/snippet}
	</BottomNav.Item>
	<BottomNav.Item value="search" label="Search" href="#search">
		{#snippet icon()}<Icon icon={luSearch} size={18} />{/snippet}
	</BottomNav.Item>
	<BottomNav.Item value="inbox" label="Inbox" href="#inbox">
		{#snippet icon()}<Icon icon={luInbox} size={18} />{/snippet}
	</BottomNav.Item>
</BottomNav.Root>
```

- `badges` — neutral and danger badge tones, a disabled tab and a custom caption.

```svelte
<script>
	import { BottomNav } from '@fractaldesign/fractalsvelte-ui/bottom-nav';

	let activeId = $state('inbox');
</script>

<BottomNav.Root bind:activeId label="Alert navigation">
	<BottomNav.Item value="inbox" label="Inbox" badge="12" badgeTone="danger" />
	<BottomNav.Item value="alerts" label="Alerts" badge="3" />
	<BottomNav.Item value="archive" label="Archive" disabled />
	<BottomNav.Item value="me">You</BottomNav.Item>
</BottomNav.Root>
```

- `non-roving` — `roving={false}` tab-through bar centred instead of spread.

```svelte
<script>
	import { BottomNav } from '@fractaldesign/fractalsvelte-ui/bottom-nav';
</script>

<BottomNav.Root label="Centred navigation" distribution="center" roving={false} gap="gap-bs">
	<BottomNav.Item value="recent" label="Recent" active />
	<BottomNav.Item value="saved" label="Saved" />
	<BottomNav.Item value="shared" label="Shared" />
</BottomNav.Root>
```
