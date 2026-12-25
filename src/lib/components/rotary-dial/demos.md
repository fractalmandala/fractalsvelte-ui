# RotaryDial demos

Every entry is one `PreviewStage` on `/components/rotary-dial`, tagged `demo="<id>"`.

- `basic` — bindable dial with a live readout and pointer drag plus arrow-key stepping.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';

	let volume = $state(64);
</script>

<RotaryDial.Root
	bind:value={volume}
	label="Volume"
	min={0}
	max={100}
	size="lg"
	formatValue={(n) => `${Math.round(n)}%`}
/>
```

- `sizes` — the six diameter presets, plus an explicit pixel diameter.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';
</script>

{#each ['xs', 'sm', 'md', 'bs', 'lg', 'xl'] as size (size)}
	<RotaryDial.Root value={55} {size} label={size} />
{/each}
<RotaryDial.Root value={55} size={110} label="110 px" />
```

- `arcs` — full-turn, half-turn and narrow arcs via `sweep` and `startAngle`.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';

	let value = $state(72);
</script>

<RotaryDial.Root bind:value={value} sweep={360} startAngle={0} label="Full turn" />
<RotaryDial.Root bind:value={value} sweep={180} startAngle={90} label="Half turn" />
<RotaryDial.Root bind:value={value} sweep={90} startAngle={135} label="Narrow" />
```

- `drag-modes` — bearing drag next to fine vertical-trim drag on the same value.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';

	let value = $state(38);
</script>

<RotaryDial.Root bind:value={value} drag="angle" label="Angle" />
<RotaryDial.Root bind:value={value} drag="vertical" label="Vertical trim" />
```

- `tones` — all five status tones on the swept arc and pointer.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';
</script>

<RotaryDial.Root value={58} tone="neutral" size="sm" showValue={false} />
<RotaryDial.Root value={58} tone="info" size="sm" showValue={false} />
<RotaryDial.Root value={58} tone="success" size="sm" showValue={false} />
<RotaryDial.Root value={58} tone="warning" size="sm" showValue={false} />
<RotaryDial.Root value={58} tone="danger" size="sm" showValue={false} />
```

- `custom-parts` — dial face composed from `RotaryDial.Ring`, `.Pointer`, `.Readout` with custom marker content.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';

	let value = $state(41);
</script>

<RotaryDial.Root bind:value={value} showValue={false}>
	<RotaryDial.Ring tone="success" />
	<RotaryDial.Pointer tone="success">
		{#snippet children({ dragging })}
			<span>{dragging ? 'held' : 'idle'}</span>
		{/snippet}
	</RotaryDial.Pointer>
	<RotaryDial.Readout tone="success" />
</RotaryDial.Root>
```

- `disabled` — enabled dial alongside a locked, non-focusable dial.

```svelte
<script>
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';

	let locked = $state(55);
</script>

<RotaryDial.Root value={55} label="Enabled" />
<RotaryDial.Root bind:value={locked} label="Disabled" disabled />
```
