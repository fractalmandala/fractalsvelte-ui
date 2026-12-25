# Avatar demos

Every entry is one `PreviewStage` on `/components/avatar`, tagged `demo="<id>"`.

- `image-and-fallback` — loaded image, delayed image with fallback, and broken-source initials fallback.

```svelte
<script>
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
</script>

<Avatar.Root>
	<Avatar.Image src="/avatar-demo.png" alt="Demo portrait" />
	<Avatar.Fallback>RT</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root delayMs={450}>
	<Avatar.Image src="/avatar-demo.png" alt="Delayed demo portrait" />
	<Avatar.Fallback>DL</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root>
	<Avatar.Image src="/missing-avatar.png" alt="Missing portrait" />
	<Avatar.Fallback>UI</Avatar.Fallback>
</Avatar.Root>
```

- `sizes` — every height step from `h-xs` to `h-3xl`.

```svelte
<script>
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
	const sizes = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl', 'h-3xl'];
</script>

{#each sizes as size, index (size)}
	<Avatar.Root {size}>
		<Avatar.Fallback textSize={index >= 5 ? 'text-md' : 'text-xs'}>{index + 1}</Avatar.Fallback>
	</Avatar.Root>
{/each}
```

- `shapes` — every corner shape from `rect` to `round`.

```svelte
<script>
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
	const shapes = ['rect', 'mincurved', 'modern', 'curved', 'round'];
</script>

{#each shapes as shape (shape)}
	<Avatar.Root {shape}>
		<Avatar.Fallback>RT</Avatar.Fallback>
	</Avatar.Root>
{/each}
```

- `tones` — fallback avatars across all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Avatar } from '@fractaldesign/fractalsvelte-ui/avatar';
</script>

<Avatar.Root tone="neutral">
	<Avatar.Fallback>NE</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root tone="info">
	<Avatar.Fallback>IN</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root tone="success">
	<Avatar.Fallback>SU</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root tone="warning">
	<Avatar.Fallback>WA</Avatar.Fallback>
</Avatar.Root>
<Avatar.Root tone="danger">
	<Avatar.Fallback>DA</Avatar.Fallback>
</Avatar.Root>
```
