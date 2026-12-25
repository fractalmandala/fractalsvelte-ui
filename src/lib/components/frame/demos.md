# Frame Demos

- `ratios` — Aspect boxes built from the registered `.frame-*` ladder.

```svelte
<script>
	import { Frame } from '@fractaldesign/fractalsvelte-ui/frame';
</script>

<Frame.Root ratio="1-1" class="width-sm">
	<div class="cover bg-main"></div>
</Frame.Root>
<Frame.Root ratio="4-3" class="width-sm">
	<div class="cover bg-panel"></div>
</Frame.Root>
<Frame.Root ratio="16-9" class="width-md">
	<div class="cover bg-surface"></div>
</Frame.Root>
```

- `surface` — Surface token, corner shape and `pad` inset.

```svelte
<script>
	import { Frame } from '@fractaldesign/fractalsvelte-ui/frame';
</script>

<Frame.Root ratio="16-9" surface="outlined" shape="curved" pad="pad-sm" class="width-md">
	<Frame.Media>
		<div class="cover bg-panel"></div>
	</Frame.Media>
</Frame.Root>
<Frame.Root ratio="1-1" surface="paneled" shape="mincurved" pad="pad-md" class="width-sm" />
```

- `caption` — Growable media region with a caption bar underneath.

```svelte
<script>
	import { Frame } from '@fractaldesign/fractalsvelte-ui/frame';
</script>

<Frame.Root ratio="4-3" pad="pad-sm" class="width-md">
	<Frame.Media>
		<div class="cover bg-main"></div>
	</Frame.Media>
	<Frame.Caption title="Dune (2021)" text="IMAX · 2.20:1" />
</Frame.Root>
<Frame.Root ratio="1-1" pad="pad-sm" class="width-sm">
	<Frame.Caption title="Portrait" text="Centered" align="xcenter" />
</Frame.Root>
```

- `free` — Free-height surface with explicit clipping.

```svelte
<script>
	import { Frame } from '@fractaldesign/fractalsvelte-ui/frame';
</script>

<Frame.Root pad="pad-md" surface="elevated">
	<span class="weight-600 text-primary">Free surface</span>
	<span class="text-sm text-secondary">Height follows the content; corners still clip.</span>
</Frame.Root>
<Frame.Root pad="pad-none" clip={false} surface="outlined" class="width-md">
	<Frame.Media>
		<div class="pad-md bg-main">
			<span class="text-sm text-secondary">Clip disabled on this free frame.</span>
		</div>
	</Frame.Media>
</Frame.Root>
```
