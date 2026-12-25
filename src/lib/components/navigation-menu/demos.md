# Navigation Menu demos

Every entry is one `PreviewStage` on `/components/navigation-menu`, tagged `demo="<id>"`.

- `site-header` — multi-item navigation bar opening rich panel content inside `NavigationMenu.Viewport` without layout shift.

```svelte
<script>
	import { NavigationMenu } from '@fractaldesign/fractalsvelte-ui/navigation-menu';
</script>

<NavigationMenu.Root>
	<NavigationMenu.List>
		<NavigationMenu.Item value="getting-started">
			<NavigationMenu.Trigger>Getting Started</NavigationMenu.Trigger>
			<NavigationMenu.Content width="width-md">
				<NavigationMenu.Link href="#install" onSelect={(e) => e.preventDefault()}>Installation</NavigationMenu.Link>
				<NavigationMenu.Link href="#tokens" onSelect={(e) => e.preventDefault()}>Token Reference</NavigationMenu.Link>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.Viewport />
</NavigationMenu.Root>
```

- `surfaces` — elevated, overlayed, paneled, and glass viewport surfaces.

```svelte
<script>
	import { NavigationMenu } from '@fractaldesign/fractalsvelte-ui/navigation-menu';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { OVERLAY_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';

	let activeSurface = $state('elevated');
</script>

{#each OVERLAY_SURFACES as surface (surface)}
	<Button.Root variant={surface === activeSurface ? 'primary' : 'outline'} size="h-sm" onclick={() => (activeSurface = surface)}>{surface}</Button.Root>
{/each}

<NavigationMenu.Root>
	<NavigationMenu.List>
		<NavigationMenu.Item value="surface-preview">
			<NavigationMenu.Trigger>Preview ({activeSurface})</NavigationMenu.Trigger>
			<NavigationMenu.Content width="width-sm">
				<NavigationMenu.Link href="#surface-card" onSelect={(e) => e.preventDefault()}>Surface: {activeSurface}</NavigationMenu.Link>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.Viewport surface={activeSurface} />
</NavigationMenu.Root>
```

- `direct-links-and-active` — inline navigation items linking directly with active `aria-current="page"` state selection.

```svelte
<script>
	import { NavigationMenu } from '@fractaldesign/fractalsvelte-ui/navigation-menu';

	let active = $state('overview');
</script>

<NavigationMenu.Root>
	<NavigationMenu.List>
		<NavigationMenu.Item value="overview">
			<NavigationMenu.Link href="#overview" active={active === 'overview'} onSelect={(e) => { e.preventDefault(); active = 'overview'; }}>Overview</NavigationMenu.Link>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="changelog">
			<NavigationMenu.Link href="#changelog" active={active === 'changelog'} onSelect={(e) => { e.preventDefault(); active = 'changelog'; }}>Changelog</NavigationMenu.Link>
		</NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>
```

- `controlled` — programmatically controlled `bind:value` navigation switching panels via buttons.

```svelte
<script>
	import { NavigationMenu } from '@fractaldesign/fractalsvelte-ui/navigation-menu';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let value = $state('');
</script>

<Button.Root variant="outline" size="h-sm" onclick={() => (value = 'docs')}>Open Docs</Button.Root>
<Button.Root variant="outline" size="h-sm" onclick={() => (value = '')}>Close</Button.Root>

<NavigationMenu.Root bind:value={value}>
	<NavigationMenu.List>
		<NavigationMenu.Item value="docs">
			<NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
			<NavigationMenu.Content width="width-sm">
				<NavigationMenu.Link href="#docs-panel" onSelect={(e) => e.preventDefault()}>Documentation Guide</NavigationMenu.Link>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.Viewport />
</NavigationMenu.Root>
```
