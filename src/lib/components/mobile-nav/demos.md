# MobileNav demos

Every entry is one `PreviewStage` on `/components/mobile-nav`, tagged `demo="<id>"`.

- `basic` — hamburger trigger opening a left sheet with a bound `activeId`, a custom header snippet, links with icons, a badge and a footer.

```svelte
<script>
	import { MobileNav } from '@fractaldesign/fractalsvelte-ui/mobile-nav';

	let activeId = $state('home');
</script>

<MobileNav.Root bind:activeId={activeId}>
	<MobileNav.Trigger />
	<MobileNav.Panel title="Menu" side="start">
		{#snippet header()}
			<span>Acme Studio</span>
		{/snippet}
		<MobileNav.Link value="home" label="Home" href="#home" />
		<MobileNav.Link value="files" label="Files" href="#files" badge="9" />
		{#snippet footer()}
			<span>Signed in as amrit</span>
		{/snippet}
	</MobileNav.Panel>
</MobileNav.Root>
```

- `placement` — the same sheet anchored to all four edges via `side`, with `width` on the rails and `height` on the top and bottom bars.

```svelte
<script>
	import { MobileNav, MOBILE_NAV_SIDES } from '@fractaldesign/fractalsvelte-ui/mobile-nav';
</script>

{#each MOBILE_NAV_SIDES as edge}
	<MobileNav.Root>
		<MobileNav.Trigger label={'Open ' + edge + ' menu'}>side: {edge}</MobileNav.Trigger>
		<MobileNav.Panel side={edge} title={'Menu · ' + edge} width="width-xs" height="h-md">
			<MobileNav.Link value="home" label="Home" href="#home" current />
		</MobileNav.Panel>
	</MobileNav.Root>
{/each}
```

- `controller` — imperative open and close through `createMobileNavController()`, with an `onActiveChange` readout of the current page.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { MobileNav, createMobileNavController } from '@fractaldesign/fractalsvelte-ui/mobile-nav';

	const navController = createMobileNavController();
	let activeId = $state('files');
	let lastActive = $state('');
</script>

<MobileNav.Root controller={navController} bind:activeId={activeId} onActiveChange={(value) => (lastActive = value)}>
	<MobileNav.Panel title="Open from code" side="end">
		<MobileNav.Link value="files" label="Files" href="#files" />
	</MobileNav.Panel>
</MobileNav.Root>
<Button.Root onclick={() => navController.open()}>Open sheet</Button.Root>
<p>active page: {lastActive}</p>
```

- `persistent` — `dismissible={false}` blocks Escape and backdrop clicks, `onDismissAttempt` counts the blocked attempts, and closing is logged to the stage console.

```svelte
<script>
	import { MobileNav } from '@fractaldesign/fractalsvelte-ui/mobile-nav';

	let blocked = $state(0);
</script>

<MobileNav.Root>
	<MobileNav.Trigger variant="primary" iconOnly={false}>Open Unsaved Menu</MobileNav.Trigger>
	<MobileNav.Panel title="Finish the task first" side="bottom" height="h-lg" dismissible={false} onDismissAttempt={() => (blocked += 1)}>
		<MobileNav.Link value="inbox" label="Inbox" href="#inbox" current />
	</MobileNav.Panel>
</MobileNav.Root>
<p>Dismissal blocked {blocked}×</p>
```
