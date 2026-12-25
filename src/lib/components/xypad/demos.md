# XYPad demos

Every entry is one `PreviewStage` on `/components/xypad`, tagged `demo="<id>"`.

- `basic` — free-drag pad with crosshair, point, live readout and arrow-key stepping.

```svelte
<script lang="ts">
	import { XYPad, type XYPadValue } from '@fractaldesign/fractalsvelte-ui/xypad';

	let value = $state<XYPadValue>({ x: 0.35, y: 0.6 });
</script>

<XYPad.Root bind:value label="Pan / tilt" divisions={0} size="md" />
```

- `grid-snapping` — a 4 x 4 division grid that also snaps the released point.

```svelte
<script lang="ts">
	import { XYPad, type XYPadValue } from '@fractaldesign/fractalsvelte-ui/xypad';

	let value = $state<XYPadValue>({ x: 0.5, y: 0.5 });
</script>

<XYPad.Root bind:value divisions={4} size="bs" label="4 × 4" />
```

- `origins` — the same position drawn with a bottom and a top `yOrigin`.

```svelte
<script>
	import { XYPad } from '@fractaldesign/fractalsvelte-ui/xypad';
</script>

<XYPad.Root value={{ x: 0.7, y: 0.25 }} yOrigin="bottom" label="Bottom origin" size="sm" />
<XYPad.Root value={{ x: 0.7, y: 0.25 }} yOrigin="top" label="Top origin" size="sm" />
```

- `sizes` — the six edge-length presets plus an explicit pixel length.

```svelte
<script>
	import { XYPad } from '@fractaldesign/fractalsvelte-ui/xypad';
</script>

<XYPad.Root value={{ x: 0.45, y: 0.55 }} size="xs" label="xs" showValue={false} />
<XYPad.Root value={{ x: 0.45, y: 0.55 }} size="md" label="md" showValue={false} />
<XYPad.Root value={{ x: 0.45, y: 0.55 }} size="xl" label="xl" showValue={false} />
<XYPad.Root value={{ x: 0.45, y: 0.55 }} size={140} label="140 px" showValue={false} />
```

- `tones` — all five status tones on the point fill.

```svelte
<script>
	import { XYPad } from '@fractaldesign/fractalsvelte-ui/xypad';

	const point = { x: 0.4, y: 0.7 };
</script>

<XYPad.Root value={point} tone="neutral" size="sm" showValue={false} />
<XYPad.Root value={point} tone="info" size="sm" showValue={false} />
<XYPad.Root value={point} tone="success" size="sm" showValue={false} />
<XYPad.Root value={point} tone="warning" size="sm" showValue={false} />
<XYPad.Root value={point} tone="danger" size="sm" showValue={false} />
```

- `composed-parts` — pad surface rebuilt from `XYPad.Grid`, `.Crosshair`, `.Thumb` and `.Readout`.

```svelte
<script lang="ts">
	import { XYPad, type XYPadValue } from '@fractaldesign/fractalsvelte-ui/xypad';

	let value = $state<XYPadValue>({ x: 0.62, y: 0.38 });
</script>

<XYPad.Root bind:value size="bs">
	<XYPad.Grid divisions={6} />
	<XYPad.Crosshair />
	<XYPad.Thumb diameter={28} tone="warning" />
	<XYPad.Readout />
</XYPad.Root>
```

- `disabled` — interactive pad alongside a locked, non-focusable pad.

```svelte
<script lang="ts">
	import { XYPad, type XYPadValue } from '@fractaldesign/fractalsvelte-ui/xypad';

	let locked = $state<XYPadValue>({ x: 0.5, y: 0.5 });
</script>

<XYPad.Root value={{ x: 0.5, y: 0.5 }} label="Enabled" size="sm" />
<XYPad.Root bind:value={locked} label="Disabled" size="sm" disabled />
```
