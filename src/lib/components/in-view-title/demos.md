# InViewTitle demos

Each entry is one `PreviewStage` on `/components/in-view-title`, tagged `demo="<id>"`.

- `scroll` — titles in a scrollable stage that reveal as they cross the threshold.

```svelte
<script>
	import { InViewTitle } from '@fractaldesign/fractalsvelte-ui/in-view-title';
</script>

<InViewTitle.Root
	text="The lane writes its own files"
	variant="word"
	stagger={70}
	threshold={0.6}
/>
```

- `variants` — all five variants side by side, re-armed by one button.

```svelte
<script>
	import { IN_VIEW_VARIANTS, InViewTitle } from '@fractaldesign/fractalsvelte-ui/in-view-title';
</script>

{#each IN_VIEW_VARIANTS as name (name)}
	<InViewTitle.Root text="Same copy each way" variant={name} stagger={60} />
{/each}
```

- `replay` — `once={false}` so the same title hides and re-reveals as it leaves and enters the stage.

```svelte
<script>
	import { InViewTitle } from '@fractaldesign/fractalsvelte-ui/in-view-title';
</script>

<InViewTitle.Root text="Watches both ways" variant="line" once={false} threshold={0.9} />
```

- `compose` — explicit `lines` for the wipe recipe, plus `InViewTitle.Segment` parts stepped one letter at a time from outside.

```svelte
<script>
	import { InViewTitle } from '@fractaldesign/fractalsvelte-ui/in-view-title';
	const lines = ['Chapter Nine', 'The long table'];
	let revealed = $state(0);
</script>

<InViewTitle.Root text="Chapter Nine" variant="wipe" {lines} stagger={140} spring="slow" />

<InViewTitle.Segment text="i" index={0} inView={0 < revealed} />
<InViewTitle.Segment text="n" index={1} inView={1 < revealed} />
<button type="button" onclick={() => (revealed += 1)}>Step the letters</button>
```
