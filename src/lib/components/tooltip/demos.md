# Tooltip demos

Every entry is one `PreviewStage` on `/components/tooltip`, tagged `demo="<id>"`.

- `sides` — tooltips anchored on `top`, `right`, `bottom`, and `left` sides with matching directional arrows.

```svelte
<script>
	import { Tooltip } from '@fractaldesign/fractalsvelte-ui/tooltip';
</script>

<Tooltip.Provider delayDuration={0} skipDelayDuration={200}>
	<Tooltip.Root>
		<Tooltip.Trigger variant="outline">top</Tooltip.Trigger>
		<Tooltip.Portal>
			<Tooltip.Content side="top">Anchored to top<Tooltip.Arrow /></Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>

	<Tooltip.Root>
		<Tooltip.Trigger variant="outline">right</Tooltip.Trigger>
		<Tooltip.Portal>
			<Tooltip.Content side="right">Anchored to right<Tooltip.Arrow /></Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
</Tooltip.Provider>
```

- `surfaces-and-shapes` — default inverted tooltip alongside all four overlay surfaces and all four control corner shapes.

```svelte
<script>
	import { Tooltip } from '@fractaldesign/fractalsvelte-ui/tooltip';
</script>

<Tooltip.Root>
	<Tooltip.Trigger variant="secondary">default (inverted)</Tooltip.Trigger>
	<Tooltip.Portal>
		<Tooltip.Content>High-contrast inverted tooltip<Tooltip.Arrow /></Tooltip.Content>
	</Tooltip.Portal>
</Tooltip.Root>

<Tooltip.Root>
	<Tooltip.Trigger variant="outline">glass</Tooltip.Trigger>
	<Tooltip.Portal>
		<Tooltip.Content surface="glass" shape="round">Surface: glass<Tooltip.Arrow /></Tooltip.Content>
	</Tooltip.Portal>
</Tooltip.Root>
```

- `icon-triggers` — icon-only buttons composed via `child` snippets with `Button.Root` and `@fractaldesign/icons`.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luBell } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Tooltip } from '@fractaldesign/fractalsvelte-ui/tooltip';
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props} variant="outline" iconOnly aria-label="Notifications">
				<Icon icon={luBell} />
			</Button.Root>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Portal>
		<Tooltip.Content>Notifications<Tooltip.Arrow /></Tooltip.Content>
	</Tooltip.Portal>
</Tooltip.Root>
```

- `controlled` — programmatically controlled `bind:open` tooltip toggled via an external switch/button.

```svelte
<script>
	import { Tooltip } from '@fractaldesign/fractalsvelte-ui/tooltip';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let open = $state(false);
</script>

<Button.Root variant="outline" onclick={() => (open = !open)}>Toggle Tooltip</Button.Root>

<Tooltip.Root bind:open>
	<Tooltip.Trigger variant="secondary">Anchor Button</Tooltip.Trigger>
	<Tooltip.Portal>
		<Tooltip.Content side="right" width="width-xs">Controlled state: open = {open}<Tooltip.Arrow /></Tooltip.Content>
	</Tooltip.Portal>
</Tooltip.Root>
```
