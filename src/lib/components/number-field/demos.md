# Number Field demos

Every entry is one `PreviewStage` on `/components/number-field`, tagged `demo="<id>"`.

- `quantity` — seat counter bounded by `min`/`max` with hold-to-repeat step buttons and the live clamped value read back.

```svelte
<script>
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';

	let seats = $state(2);
</script>

<NumberField.Root bind:value={seats} min={0} max={12} placeholder="No booking" />
```

- `currency-affixes` — US dollars with a `prefix`, thousands grouping, and a function-form `suffix`.

```svelte
<script>
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';

	let price = $state(1299.5);
</script>

<NumberField.Root bind:value={price} min={0} max={50000} step={0.5} prefix="$" suffix={(value) => value !== null && value >= 10000 ? ' incl. tax' : ''} />
<NumberField.Root bind:value={price} prefix="Refunded $" suffix=" net" />
```

- `locales-precision` — the same value formatted through `en-US`, `de-DE`, and `en-IN` locales plus a fractional `0.25` step.

```svelte
<script>
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';

	let shared = $state(98765.43);
</script>

<NumberField.Root bind:value={shared} locale="en-US" min={0} />
<NumberField.Root bind:value={shared} locale="de-DE" min={0} />
<NumberField.Root bind:value={shared} locale="en-IN" min={0} />
<NumberField.Root bind:value={shared} min={0} max={10} step={0.25} largeStep={1} />
```

- `sizes-states` — field height rungs, corner shapes, and the disabled, readonly, and invalid states.

```svelte
<script>
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';
</script>

<NumberField.Root size="h-md" value={8} min={0} max={20} />
<NumberField.Root size="h-xl" value={8} min={0} max={20} />
<NumberField.Root shape="curved" value={4} />
<NumberField.Root value={15} disabled />
<NumberField.Root value={7} readonly />
<NumberField.Root value={99} min={0} max={50} invalid />
```

- `custom-layout` — the four parts composed manually through the `children` snippet with centered digits.

```svelte
<script>
	import { NumberField } from '@fractaldesign/fractalsvelte-ui/number-field';

	let volume = $state(6);
</script>

<NumberField.Root bind:value={volume} min={0} max={11} align="center">
	{#snippet children(state)}
		<NumberField.Input />
		<NumberField.Increment label="Increase volume" />
		<NumberField.Decrement label="Decrease volume" />
	{/snippet}
</NumberField.Root>
```
