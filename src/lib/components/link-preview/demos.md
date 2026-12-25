# Link Preview demos

Every entry is one `PreviewStage` on `/components/link-preview`, tagged `demo="<id>"`.

- `inline-card` — inline prose links revealing avatar, description, and repository metadata preview cards on hover or focus.

```svelte
<script>
	import { LinkPreview } from '@fractaldesign/fractalsvelte-ui/link-preview';
</script>

Built by
<LinkPreview.Root openDelay={80} closeDelay={120}>
	<LinkPreview.Trigger href="#fractaldesign">@fractaldesign</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content width="width-sm">
			<LinkPreview.Arrow />
			<span>Fractal Design Studio</span>
			<p>Closed-world Svelte 5 UI primitives.</p>
		</LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>
for zero-runtime styling overhead.
```

- `sides` — link preview cards placed across `top`, `right`, `bottom`, and `left` sides.

```svelte
<script>
	import { LinkPreview } from '@fractaldesign/fractalsvelte-ui/link-preview';
</script>

<LinkPreview.Root>
	<LinkPreview.Trigger href="#top">top</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content side="top" width="width-xs"><LinkPreview.Arrow /><span>Above the link</span></LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>

<LinkPreview.Root>
	<LinkPreview.Trigger href="#left">left</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content side="left" width="width-xs"><LinkPreview.Arrow /><span>Left of the link</span></LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { LinkPreview } from '@fractaldesign/fractalsvelte-ui/link-preview';
</script>

<LinkPreview.Root>
	<LinkPreview.Trigger href="#glass">glass</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content surface="glass" width="width-md">
			<LinkPreview.Arrow />
			<span>Surface: glass</span>
		</LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>
```

- `controlled` — controlled `bind:open` link preview toggled programmatically by a button.

```svelte
<script>
	import { LinkPreview } from '@fractaldesign/fractalsvelte-ui/link-preview';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let open = $state(false);
</script>

<Button.Root variant="outline" onclick={() => (open = !open)}>Toggle Preview</Button.Root>

<LinkPreview.Root bind:open>
	<LinkPreview.Trigger href="#notes">Release notes</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content side="right" width="width-sm">
			<LinkPreview.Arrow />
			<span>Controlled preview, open = {open}</span>
		</LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>
```
