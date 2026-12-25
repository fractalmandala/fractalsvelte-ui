# Meter demos

Every entry is one `PreviewStage` on `/components/meter`, tagged `demo="<id>"`. The fenced block
under each entry is the usage code the stage shows and copies.

- `values` — scalar readings across low, mid, and high thresholds with interactive stepping.

```svelte
<script>
	import { Meter } from '@fractaldesign/fractalsvelte-ui/meter';

	let quota = $state(60);
</script>

<Meter.Root value={quota} aria-label="Disk quota" />
<Meter.Root value={20} tone="success" aria-label="CPU load" />
<Meter.Root value={58} tone="warning" aria-label="Memory" />
<Meter.Root value={91} tone="danger" aria-label="Disk pressure" />
```

- `tones` — all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Meter } from '@fractaldesign/fractalsvelte-ui/meter';
</script>

<Meter.Root value={65} tone="neutral" />
<Meter.Root value={65} tone="info" />
<Meter.Root value={65} tone="success" />
<Meter.Root value={65} tone="warning" />
<Meter.Root value={65} tone="danger" />
```

- `sizes-and-shapes` — height steps and corner shapes side by side.

```svelte
<script>
	import { Meter } from '@fractaldesign/fractalsvelte-ui/meter';
</script>

<Meter.Root value={65} size="h-xs" />
<Meter.Root value={65} size="h-sm" />
<Meter.Root value={65} size="h-md" />
<Meter.Root value={65} size="h-bs" />

<Meter.Root value={65} size="h-sm" shape="rect" />
<Meter.Root value={65} size="h-sm" shape="mincurved" />
<Meter.Root value={65} size="h-sm" shape="modern" />
<Meter.Root value={65} size="h-sm" shape="curved" />
<Meter.Root value={65} size="h-sm" shape="round" />
```
