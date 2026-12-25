# Fader demos

Every entry is one `PreviewStage` on `/components/fader`, tagged `demo="<id>"`.

- `vertical-default` — three upright faders with bindable values, per-fader cap size, tone, and step.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';

	let gain = $state(72);
	let drive = $state(38);
</script>

<Fader.Root bind:value={gain} min={0} max={100} label="Gain" size="h-lg" />
<Fader.Root bind:value={drive} size="h-md" channel="h-sm" tone="info" label="Drive" />
<Fader.Root bind:value={drive} step={0.5} size="h-xl" shape="round" marks={0} label="Pan" />
```

- `horizontal` — `orientation="horizontal"` channel with a live percentage readout.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';

	let width = $state(64);
</script>

<Fader.Root bind:value={width} orientation="horizontal" label="Width" tone="success" />
```

- `caps-and-channels` — every `size` step against the three `channel` thickness steps.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';
</script>

<Fader.Root value={30} size="h-sm" label="Cap sm" />
<Fader.Root value={44} size="h-lg" label="Cap lg" />
<Fader.Root value={58} size="h-xl" label="Cap xl" />

<Fader.Root value={38} orientation="horizontal" channel="h-xs" label="Channel xs" />
<Fader.Root value={60} orientation="horizontal" channel="h-sm" label="Channel sm" />
<Fader.Root value={82} orientation="horizontal" channel="h-md" label="Channel md" />
```

- `thumb-shapes` — the five `shape` presets on the cap, proving they beat `.thumb`'s layered radius.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';
</script>

<Fader.Root value={50} orientation="horizontal" shape="rect" label="Rect" />
<Fader.Root value={50} orientation="horizontal" shape="mincurved" label="Mincurved" />
<Fader.Root value={50} orientation="horizontal" shape="modern" label="Modern" />
<Fader.Root value={50} orientation="horizontal" shape="curved" label="Curved" />
<Fader.Root value={50} orientation="horizontal" shape="round" label="Round" />
```

- `tones` — the filled channel across all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';
</script>

<Fader.Root value={62} tone="neutral" label="Neutral" />
<Fader.Root value={62} tone="info" label="Info" />
<Fader.Root value={62} tone="success" label="Success" />
<Fader.Root value={62} tone="warning" label="Warning" />
<Fader.Root value={62} tone="danger" label="Danger" />
```

- `scale-divisions` — hand-composed parts with a `bipolar` fill and a labelled `Fader.Scale`.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';

	let bias = $state(34);
</script>

<Fader.Root bind:value={bias} min={0} max={100} label="Bias" size="h-bs">
	<Fader.Track>
		<Fader.Fill tone="warning" bipolar />
		<Fader.Thumb marks={2} />
	</Fader.Track>
	<Fader.Scale divisions={5} showValue format={(value) => (value - 50).toFixed(0)} />
</Fader.Root>
```

- `disabled-and-commits` — enabled fader logging `onValueCommit` events next to a disabled one.

```svelte
<script>
	import { Fader } from '@fractaldesign/fractalsvelte-ui/fader';

	let live = $state(58);

	function logCommit(next) {
		console.log(next);
	}
</script>

<Fader.Root bind:value={live} onValueCommit={logCommit} orientation="horizontal" label="Live" />
<Fader.Root value={41} orientation="horizontal" label="Locked" disabled />
```
