# Waveform demos

Each entry is one `PreviewStage` on `/components/waveform`, tagged `demo="<id>"`.

- `static` — an amplitude array rendered as bottom-aligned bars quantised to the height rungs.

```svelte
<script>
	import { Waveform } from '@fractaldesign/fractalsvelte-ui/waveform';
</script>

<Waveform.Root peaks={[0.3, 0.8, 0.5, 1, 0.2, 0.7]} interactive={false} />
```

- `live` — equal bars pulsing with the `anim-stretch` wave, each phased by its own `--i` index.

```svelte
<script>
	import { Waveform } from '@fractaldesign/fractalsvelte-ui/waveform';
</script>

<Waveform.Root mode="live" anim="stretch" bars={28} interactive={false} />
```

- `seek` — an interactive waveform with a bindable playhead, colour split, and a `Waveform.Time` readout.

```svelte
<script>
	import { Waveform } from '@fractaldesign/fractalsvelte-ui/waveform';

	let progress = $state(35);
</script>

<Waveform.Root bind:progress={progress} duration={214} size="h-xl">
	<Waveform.Bars size="h-xl" />
	<Waveform.Time layout="both" />
</Waveform.Root>
```

- `tones` — several tones and shapes of the same peaks side by side.

```svelte
<script>
	import { Waveform } from '@fractaldesign/fractalsvelte-ui/waveform';
</script>

<Waveform.Root tone="neutral" barWidth={5} size="h-md" interactive={false} />
<Waveform.Root tone="info" barWidth={5} size="h-md" interactive={false} />
<Waveform.Root tone="success" barWidth={5} size="h-md" interactive={false} />
<Waveform.Root tone="warning" barWidth={5} size="h-md" interactive={false} />
<Waveform.Root tone="danger" barWidth={5} size="h-md" interactive={false} />
```
