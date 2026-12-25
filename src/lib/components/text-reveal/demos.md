# TextReveal demos

Each entry is one `PreviewStage` on `/components/text-reveal`, tagged `demo="<id>"`.

- `headline` — a three-line headline whose words rise out of their own clip, staggered across lines.

```svelte
<script>
	import { TextReveal } from '@fractaldesign/fractalsvelte-ui/text-reveal';

	const headline = 'Type that arrives\nword by word\nout of its own line box.';
</script>

<TextReveal.Root text={headline} class="text-3xl weight-700 measure-md" />
```

- `characters` — `unit="char"` with `gap=""`, so a short line assembles letter by letter.

```svelte
<script>
	import { TextReveal } from '@fractaldesign/fractalsvelte-ui/text-reveal';
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';

	let letters = $state('Assembling letters');
</script>

<TextReveal.Root text={letters} unit="char" gap="" enter="edge-top" stagger={34} spring="gentle" class="text-2xl weight-600" />
<Input.Root bind:value={letters} size="h-md" textSize="text-sm" />
```

- `enters` — the same copy re-revealed through every `enter` origin.

```svelte
<script>
	import { TextReveal, TEXT_REVEAL_ENTERS } from '@fractaldesign/fractalsvelte-ui/text-reveal';
</script>

{#each TEXT_REVEAL_ENTERS as enter (enter)}
	<TextReveal.Root {enter} text="Same copy, different origin" stagger={45} spring="snappy" class="text-lg weight-600" />
{/each}
```

- `compose` — `TextReveal.Line` and `TextReveal.Segment` placed by hand inside a `clip={false}` root.

```svelte
<script>
	import { TextReveal } from '@fractaldesign/fractalsvelte-ui/text-reveal';

	const lines = ['Composed by hand', 'Two Line parts', 'One offset each'];
</script>

<TextReveal.Root text={lines.join(' ')} clip={false} class="text-2xl weight-600">
	{#each lines as line, lineIndex (lineIndex)}
		<TextReveal.Line text={line} offset={lineIndex * 3} />
	{/each}
</TextReveal.Root>

<TextReveal.Segment text="bare" index={0} class="text-lg weight-600" />
```
