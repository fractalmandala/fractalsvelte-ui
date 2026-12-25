# Image demos

Each entry is one `PreviewStage` on `/components/image`, tagged `demo="<id>"`.

- `fit` — the same photo in a 4-3 frame rendered with each object-fit mode.

```svelte
<script>
	import { Image } from '@fractaldesign/fractalsvelte-ui/image';
</script>

<Image.Root src="https://picsum.photos/seed/ui/640/480" alt="Demo portrait" frame="4-3" width="width-md" fit="cover" />
<Image.Root src="https://picsum.photos/seed/ui/640/480" alt="Demo portrait" frame="4-3" width="width-md" fit="contain" />
<Image.Root src="https://picsum.photos/seed/ui/640/480" alt="Demo portrait" frame="4-3" width="width-md" fit="fill" />
<Image.Root src="https://picsum.photos/seed/ui/640/480" alt="Demo portrait" frame="4-3" width="width-md" fit="scale-down" />
```

- `frames` — common aspect-ratio frames at a fixed width.

```svelte
<script>
	import { Image } from '@fractaldesign/fractalsvelte-ui/image';
</script>

<Image.Root src="https://picsum.photos/seed/ui/640/640" alt="Square" frame="1-1" width="width-sm" />
<Image.Root src="https://picsum.photos/seed/ui/640/360" alt="Wide" frame="16-9" width="width-sm" />
<Image.Root src="https://picsum.photos/seed/ui/640/480" alt="Classic" frame="4-3" width="width-sm" />
```

- `shapes` — the shape radius steps applied to a square image.

```svelte
<script>
	import { Image } from '@fractaldesign/fractalsvelte-ui/image';
</script>

<Image.Root src="https://picsum.photos/seed/ui/640/640" alt="Demo portrait" frame="1-1" width="width-sm" shape="rect" />
<Image.Root src="https://picsum.photos/seed/ui/640/640" alt="Demo portrait" frame="1-1" width="width-sm" shape="modern" />
<Image.Root src="https://picsum.photos/seed/ui/640/640" alt="Demo portrait" frame="1-1" width="width-sm" shape="round" />
```

- `placeholder` — a failed source showing the default alt-text placeholder and a custom fallback snippet.

```svelte
<script>
	import { Image } from '@fractaldesign/fractalsvelte-ui/image';
</script>

<Image.Root src="https://picsum.photos/seed/missing" alt="Studio portrait" frame="4-3" width="width-md" />
<Image.Root src="https://picsum.photos/seed/missing" alt="Studio portrait" frame="4-3" width="width-md">
	{#snippet fallback()}
		<span>Image unavailable</span>
	{/snippet}
</Image.Root>
```
