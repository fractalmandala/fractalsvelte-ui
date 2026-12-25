# Aspect Ratio demos

Every entry is one `PreviewStage` on `/components/aspect-ratio`, tagged `demo="<id>"`.

- `ratios` — frames maintaining `16 / 9`, `4 / 3`, `1 / 1`, and `3 / 4` proportions side by side.

```svelte
<script>
	import { AspectRatio } from '@fractaldesign/fractalsvelte-ui/aspect-ratio';
</script>

<AspectRatio.Root ratio={16 / 9}><span>16 / 9</span></AspectRatio.Root>
<AspectRatio.Root ratio={4 / 3}><span>4 / 3</span></AspectRatio.Root>
<AspectRatio.Root ratio={1}><span>1 / 1</span></AspectRatio.Root>
<AspectRatio.Root ratio={3 / 4}><span>3 / 4</span></AspectRatio.Root>
```

- `shapes` — container corner shapes from `rect` to `curved`.

```svelte
<script>
	import { AspectRatio } from '@fractaldesign/fractalsvelte-ui/aspect-ratio';
</script>

<AspectRatio.Root ratio={16 / 9} shape="rect"><span>rect</span></AspectRatio.Root>
<AspectRatio.Root ratio={16 / 9} shape="mincurved"><span>mincurved</span></AspectRatio.Root>
<AspectRatio.Root ratio={16 / 9} shape="modern"><span>modern</span></AspectRatio.Root>
<AspectRatio.Root ratio={16 / 9} shape="curved"><span>curved</span></AspectRatio.Root>
```

- `media-cover` — full-bleed `fit-cover` image cropped inside `16 / 9` and `1 / 1` frames.

```svelte
<script>
	import { AspectRatio } from '@fractaldesign/fractalsvelte-ui/aspect-ratio';
</script>

<AspectRatio.Root ratio={16 / 9}>
	<img src="/cover.png" alt="Widescreen media frame" class="full fit-cover" />
</AspectRatio.Root>

<AspectRatio.Root ratio={1}>
	<img src="/cover.png" alt="Square media frame" class="full fit-cover" />
</AspectRatio.Root>
```
