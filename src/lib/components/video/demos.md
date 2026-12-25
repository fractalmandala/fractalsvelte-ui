# Video demos

Each entry is one `PreviewStage` on `/components/video`, tagged `demo="<id>"`.

- `basic` — a 16-9 player with the built-in overlay control bar (play, time, seek, mute).

```svelte
<script>
	import { Video } from '@fractaldesign/fractalsvelte-ui/video';

	const src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
</script>

<Video.Root {src} title="For Bigger Blazes" ratio="16-9" muted />
```

- `frames` — the same source shown through the 4-3, 1-1, and 3-4 aspect frames.

```svelte
<script>
	import { Video } from '@fractaldesign/fractalsvelte-ui/video';

	const src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
</script>

<Video.Root {src} ratio="4-3" fit="cover" overlay={false} />
<Video.Root {src} ratio="1-1" fit="cover" overlay={false} />
<Video.Root {src} ratio="3-4" fit="cover" overlay={false} />
```

- `cards` — title and caption framing around a square video with a poster.

```svelte
<script>
	import { Video } from '@fractaldesign/fractalsvelte-ui/video';

	const src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
</script>

<Video.Root
	{src}
	poster="/studio-poster.png"
	ratio="1-1"
	fit="cover"
	title="Studio loop"
	caption="Muted autoplay with an overlay bar."
	muted
	width="width-full"
/>
```

- `native` — the browser's native controls via `controls` with the overlay disabled.

```svelte
<script>
	import { Video } from '@fractaldesign/fractalsvelte-ui/video';

	const src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
</script>

<Video.Root {src} ratio="16-9" controls overlay={false} />
```
