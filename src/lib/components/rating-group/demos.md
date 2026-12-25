# Rating Group demos

Every entry is one `PreviewStage` on `/components/rating-group`, tagged `demo="<id>"`.

- `interactive` — 5-star interactive rating picker with live value readout and Reset action.

```svelte
<script>
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';

	let rating = $state(4);
</script>

<RatingGroup.Root bind:value={rating} max={5} aria-label="Package rating" />
<Button.Root size="h-bs" variant="outline" onclick={() => (rating = 0)}>Reset</Button.Root>
```

- `half-stars` — `allowHalf` enabled to support half-point ratings cleanly.

```svelte
<script>
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';

	let rating = $state(3.5);
</script>

<RatingGroup.Root bind:value={rating} max={5} allowHalf aria-label="Half-star rating" />
```

- `sizes` — star sizes across `h-sm`, `h-md`, `h-bs`, and `h-lg`.

```svelte
<script>
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';
</script>

<RatingGroup.Root value={4} max={5} size="h-sm" aria-label="Small rating" />
<RatingGroup.Root value={4} max={5} size="h-md" aria-label="Medium rating" />
<RatingGroup.Root value={4} max={5} size="h-bs" aria-label="Big-small rating" />
<RatingGroup.Root value={4} max={5} size="h-lg" aria-label="Large rating" />
```

- `tones` — active star fills across all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';
</script>

<RatingGroup.Root value={4} max={5} tone="neutral" aria-label="Neutral rating" />
<RatingGroup.Root value={4} max={5} tone="info" aria-label="Info rating" />
<RatingGroup.Root value={4} max={5} tone="success" aria-label="Success rating" />
<RatingGroup.Root value={4} max={5} tone="warning" aria-label="Warning rating" />
<RatingGroup.Root value={4} max={5} tone="danger" aria-label="Danger rating" />
```

- `states` — read-only and disabled rating groups alongside interactive control.

```svelte
<script>
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';
</script>

<RatingGroup.Root value={4} max={5} aria-label="Interactive rating" />
<RatingGroup.Root value={4} max={5} readonly aria-label="Readonly rating" />
<RatingGroup.Root value={3} max={5} disabled aria-label="Disabled rating" />
```
