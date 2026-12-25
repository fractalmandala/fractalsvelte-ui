# Animated Counter Demos

- `basic` — Tweens from zero to a target on mount.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
</script>

<AnimatedCounter.Root value={12480} format="grouped" duration={900} />
<AnimatedCounter.Root value={3.14159} decimals={3} format="plain" />
```

- `formats` — Grouped, percent, currency and compact number styles.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
</script>

<AnimatedCounter.Root label="Grouped" value={2048000} format="grouped" />
<AnimatedCounter.Root label="Percent" value={0.8623} format="percent" decimals={1} />
<AnimatedCounter.Root label="Currency" value={1299.5} format="currency" decimals={2} />
<AnimatedCounter.Root label="Compact" value={8420000} format="compact" />
```

- `trend` — Value with an up/down trend chip and signed delta.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
</script>

<AnimatedCounter.Root from={9200} value={12480} label="Active users">
	<AnimatedCounter.Value perChar />
	<AnimatedCounter.Trend />
</AnimatedCounter.Root>
<AnimatedCounter.Root from={640} value={412} direction="down" format="plain" suffix="ms">
	<AnimatedCounter.Value />
	<AnimatedCounter.Trend />
</AnimatedCounter.Root>
```

- `digits` — Per-character reveal with a stagger.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
</script>

<AnimatedCounter.Root value={97.4} decimals={1} enter="reveal" stagger={60}>
	<AnimatedCounter.Value perChar />
</AnimatedCounter.Root>
<AnimatedCounter.Root value={5150} enter="plain">
	<AnimatedCounter.Value perChar />
</AnimatedCounter.Root>
```

- `live` — Re-tween whenever the target changes from the controls.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';

	let live = $state(12480);
</script>

<button type="button" onclick={() => (live = Math.round(4000 + Math.random() * 26000))}>Regenerate</button>
<AnimatedCounter.Root value={live} format="grouped">
	<AnimatedCounter.Value />
	<AnimatedCounter.Trend />
</AnimatedCounter.Root>
```

- `enter` — Count only once the value scrolls into view.

```svelte
<script>
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
</script>

<AnimatedCounter.Root value={250000} format="compact" countOnEnter threshold={0.4} label="Miles driven" />
<AnimatedCounter.Root value={4.9} decimals={1} format="plain" countOnEnter suffix=" / 5" label="Rating" />
```
