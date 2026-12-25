# chip-group demos

Every entry is one `PreviewStage` on `/components/chip-group`, tagged `demo="<id>"`.

- `multiple` — multi-select topic chips with the check affordance on selected chips.

```svelte
<script>
	import { ChipGroup } from '@fractaldesign/fractalsvelte-ui/chip-group';

	let topics = $state(['svelte', 'audio']);
</script>

<ChipGroup.Root bind:value={topics} label="Topics">
	<ChipGroup.Chip value="svelte" />
	<ChipGroup.Chip value="rust" />
	<ChipGroup.Chip value="gpui" />
	<ChipGroup.Chip value="audio" />
</ChipGroup.Root>
```

- `single` — exclusive single-choice chips, press again to clear.

```svelte
<script>
	import { ChipGroup } from '@fractaldesign/fractalsvelte-ui/chip-group';

	let language = $state(['english']);
</script>

<ChipGroup.Root bind:value={language} multiple={false} label="Language">
	<ChipGroup.Chip value="english" />
	<ChipGroup.Chip value="punjabi" />
	<ChipGroup.Chip value="spanish" />
</ChipGroup.Root>
```

- `overflow` — more chips than `maxVisible`, folded behind a "+N more" chip that pins the selection.

```svelte
<script>
	import { ChipGroup } from '@fractaldesign/fractalsvelte-ui/chip-group';

	let fruits = $state(['mango']);
</script>

<ChipGroup.Root bind:value={fruits} label="Fruits" maxVisible={4}>
	<ChipGroup.Chip value="mango" />
	<ChipGroup.Chip value="fig" />
	<ChipGroup.Chip value="plum" />
	<ChipGroup.Chip value="lychee" />
	<ChipGroup.Chip value="guava" />
	<ChipGroup.Chip value="jamun" />
</ChipGroup.Root>
```

- `axes` — the inherited `variant`, `size` and `shape` type axes across three groups.

```svelte
<script>
	import { ChipGroup } from '@fractaldesign/fractalsvelte-ui/chip-group';

	let themed = $state(['themed']);
	let outline = $state([]);
</script>

<ChipGroup.Root bind:value={themed} label="Themed group" variant="themed" size="h-md" shape="round">
	<ChipGroup.Chip value="themed" />
	<ChipGroup.Chip value="ghost" disabled label="disabled chip" />
</ChipGroup.Root>

<ChipGroup.Root bind:value={outline} label="Outline group" variant="outline" gap="gap-xs" textSize="text-xs">
	<ChipGroup.Chip value="outline" />
	<ChipGroup.Chip value="xs" />
</ChipGroup.Root>
```
