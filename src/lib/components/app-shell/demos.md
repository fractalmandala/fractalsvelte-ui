# AppShell demos

Each entry is one `PreviewStage` on `/components/app-shell`, tagged `demo="<id>"`.

- `canonical` — header, left rail, main area and footer at full page height.

```svelte
<script>
	import { AppShell } from '@fractaldesign/fractalsvelte-ui/app-shell';
</script>

<AppShell.Root>
	<AppShell.Header>Atlas</AppShell.Header>
	<AppShell.Body>
		<AppShell.Sidebar>Overview</AppShell.Sidebar>
		<AppShell.Main>Documents</AppShell.Main>
	</AppShell.Body>
	<AppShell.Footer>Synced</AppShell.Footer>
</AppShell.Root>
```

- `collapsible-rails` — `bind:sidebarOpen` driven by a header toggle, with `dismissable` Escape close.

```svelte
<script>
	import { AppShell } from '@fractaldesign/fractalsvelte-ui/app-shell';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let railOpen = $state(true);
</script>

<Button.Root size="h-sm" variant="ghost" onclick={() => (railOpen = !railOpen)}>Toggle rail</Button.Root>
<AppShell.Root bind:sidebarOpen={railOpen} dismissable>
	<AppShell.Body>
		<AppShell.Sidebar collapsible>Overview</AppShell.Sidebar>
		<AppShell.Main>Documents</AppShell.Main>
	</AppShell.Body>
</AppShell.Root>
```

- `dual-rails` — left navigation rail plus a right table-of-contents rail, clamped content width.

```svelte
<script>
	import { AppShell } from '@fractaldesign/fractalsvelte-ui/app-shell';
</script>

<AppShell.Root clamped>
	<AppShell.Header>Atlas</AppShell.Header>
	<AppShell.Body gap="gap-lg">
		<AppShell.Sidebar>Overview</AppShell.Sidebar>
		<AppShell.Main>Layout contract</AppShell.Main>
		<AppShell.Sidebar side="right">Introduction</AppShell.Sidebar>
	</AppShell.Body>
</AppShell.Root>
```

- `contained` — a `fit` shell inside a bounded panel, composed with `Header.Root` as the top strip.

```svelte
<script>
	import { AppShell } from '@fractaldesign/fractalsvelte-ui/app-shell';
	import { Header } from '@fractaldesign/fractalsvelte-ui/header';
</script>

<AppShell.Root fit>
	<Header.Root size="h-md">
		<Header.Title level={3} text="Q4 rollup" align="center" />
	</Header.Root>
	<AppShell.Body>
		<AppShell.Main scroll>Report contents</AppShell.Main>
	</AppShell.Body>
	<AppShell.Footer>Saved locally</AppShell.Footer>
</AppShell.Root>
```
