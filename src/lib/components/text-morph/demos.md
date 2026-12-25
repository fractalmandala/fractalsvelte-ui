# TextMorph demos

Each entry is one `PreviewStage` on `/components/text-morph`, tagged `demo="<id>"`.

- `label-swap` — a char-level morph between mode names, driven by buttons that rewrite `text`.

```svelte
<script>
	import { TextMorph } from '@fractaldesign/fractalsvelte-ui/text-morph';

	let mode = $state('Draft');
</script>

<button type="button" onclick={() => (mode = mode === 'Draft' ? 'Published' : 'Draft')}>Switch mode</button>
<TextMorph.Root text={mode} unit="char" enter="scale" spring="gentle" class="text-3xl weight-700" />
```

- `word-unit` — the same swap at word granularity, where untouched words never move.

```svelte
<script>
	import { TextMorph } from '@fractaldesign/fractalsvelte-ui/text-morph';

	const statuses = ['Saving the draft', 'Reading the draft', 'Shipping the release'];
	let index = $state(0);
</script>

<button type="button" onclick={() => (index = (index + 1) % statuses.length)}>Rewrite the sentence</button>
<TextMorph.Root text={statuses[index]} unit="word" enter="left" spring="bouncy" stagger={40} />
```

- `entrances` — one label changed across every `enter` origin, plus the `spring` recipes.

```svelte
<script>
	import { TextMorph, TEXT_MORPH_ENTERS, TEXT_MORPH_SPRINGS } from '@fractaldesign/fractalsvelte-ui/text-morph';

	let word = $state('Blur');
</script>

<button type="button" onclick={() => (word = word === 'Blur' ? 'Slide' : 'Blur')}>Change every label</button>
{#each TEXT_MORPH_ENTERS as enter}
	<TextMorph.Root text={word} {enter} />
{/each}
{#each TEXT_MORPH_SPRINGS as spring}
	<TextMorph.Root text={word} {spring} enter="blur" />
{/each}
```

- `compose` — `TextMorph.Segment` used by hand to sequence an arbitrary list of tokens.

```svelte
<script>
	import { TextMorph } from '@fractaldesign/fractalsvelte-ui/text-morph';

	const tokens = ['zero', 'css', 'motion'];
</script>

<div class="row wrap gap-sm">
	{#each tokens as token, index}
		<TextMorph.Segment text={token} {index} />
	{/each}
</div>
<TextMorph.Root text={tokens.join(' ')} unit="word" animated={false} />
```
