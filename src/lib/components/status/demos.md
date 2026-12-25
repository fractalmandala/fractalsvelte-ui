# Status demos

Each entry is one `PreviewStage` on `/components/status`, tagged `demo="<id>"`.

- `tones` — a pill per semantic tone, each with an integrated dot and text label.

```svelte
<script>
	import { Status } from '@fractaldesign/fractalsvelte-ui/status';
</script>

<Status.Root tone="neutral" label="neutral" />
<Status.Root tone="info" label="info" />
<Status.Root tone="success" label="success" />
<Status.Root tone="warning" label="warning" />
<Status.Root tone="danger" label="danger" />
```

- `lite` — outline-only pills without the tinted surface.

```svelte
<script>
	import { Status } from '@fractaldesign/fractalsvelte-ui/status';
</script>

<Status.Root lite>info</Status.Root>
<Status.Root lite>success</Status.Root>
<Status.Root lite>warning</Status.Root>
<Status.Root lite>danger</Status.Root>
```

- `animated` — a live server status pill pulsing its dot, next to a static one.

```svelte
<script>
	import { Status } from '@fractaldesign/fractalsvelte-ui/status';
</script>

<Status.Root tone="success" animated live label="Online" />
<Status.Root tone="success" label="Online" />
<Status.Root tone="danger" animated live label="Syncing" />
```

- `dot` — standalone `Status.Dot` indicators across variants, with and without a screen-reader label.

```svelte
<script>
	import { Status } from '@fractaldesign/fractalsvelte-ui/status';
</script>

<Status.Dot variant="primary" label="primary" />
<Status.Dot variant="info" label="info" />
<Status.Dot variant="success" label="success" />
<Status.Dot variant="warning" label="warning" />
<Status.Dot variant="danger" label="danger" />
<Status.Dot variant="danger" animated />
```
