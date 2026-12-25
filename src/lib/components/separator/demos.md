# Separator demos

Every entry is one `PreviewStage` on `/components/separator`, tagged `demo="<id>"`.

- `orientations` — horizontal and vertical dividers shown side by side.

```svelte
<script>
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
</script>

<Separator.Root orientation="horizontal" />
<div class="row ycenter gap-md">
	<span>Left</span>
	<Separator.Root orientation="vertical" size="h-bs" />
	<span>Right</span>
</div>
```

- `vertical-sizes` — vertical dividers across every height step from `h-xs` to `h-3xl`.

```svelte
<script>
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
</script>

<Separator.Root orientation="vertical" size="h-xs" />
<Separator.Root orientation="vertical" size="h-md" />
<Separator.Root orientation="vertical" size="h-bs" />
<Separator.Root orientation="vertical" size="h-lg" />
<Separator.Root orientation="vertical" size="h-3xl" />
```

- `section-and-toolbar` — combined section divider and vertical toolbar dividers.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
</script>

<Separator.Root />
<div class="row ycenter gap-sm">
	<Button.Root size="h-bs" variant="ghost">Copy</Button.Root>
	<Separator.Root orientation="vertical" size="h-md" />
	<Button.Root size="h-bs" variant="ghost">Paste</Button.Root>
</div>
```
