# Waterfall demos

Each entry is one `PreviewStage` on `/components/waterfall`, tagged `demo="<id>"`.

- `book` — a full depth book with bid and ask ladders sized against the shared volume axis.

```svelte
<script>
	import { Waterfall } from '@fractaldesign/fractalsvelte-ui/waterfall';

	const bids = [{ price: 64210, size: 42 }, { price: 64202, size: 28 }];
	const asks = [{ price: 64232, size: 36 }, { price: 64240, size: 18 }];
</script>

<Waterfall.Root {bids} {asks} barHeight="h-sm" reveal />
```

- `single` — a one-sided ladder via `side` with custom price precision.

```svelte
<script>
	import { Waterfall } from '@fractaldesign/fractalsvelte-ui/waterfall';

	const ladder = [{ price: 118.4, size: 52 }, { price: 118.35, size: 31 }];
</script>

<Waterfall.Root bids={ladder} side="buy" decimals={3} barHeight="h-xs" />
```

- `live` — an animated ladder with `animate` shimmer fills and staggered `reveal` row entrances.

```svelte
<script>
	import { Waterfall } from '@fractaldesign/fractalsvelte-ui/waterfall';

	const bids = [{ price: 2480, size: 44 }, { price: 2477, size: 26 }];
	const asks = [{ price: 2489, size: 38 }, { price: 2492, size: 19 }];
</script>

<Waterfall.Root {bids} {asks} animate reveal barHeight="h-md" shape="modern" />
```

- `manual` — a custom body composed from `Waterfall.Header` and manual `Waterfall.Level` rows.

```svelte
<script>
	import { Waterfall } from '@fractaldesign/fractalsvelte-ui/waterfall';
</script>

<Waterfall.Root maxVolume={70}>
	<Waterfall.Header priceLabel="Strike" sizeLabel="Open interest" />
	<Waterfall.Level price={3120} size={44} side="buy" index={0} />
	<Waterfall.Level price={3130} size={58} side="sell" index={1} />
</Waterfall.Root>
```
