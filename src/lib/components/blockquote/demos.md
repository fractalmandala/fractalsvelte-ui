# Blockquote demos

Each entry is one `PreviewStage` on `/components/blockquote`, tagged `demo="<id>"`.

- `quote` — a lead quotation with an author string and a citation.

```svelte
<script>
	import { Blockquote } from '@fractaldesign/fractalsvelte-ui/blockquote';
</script>

<Blockquote.Root
	quote="The computer can never play the same way twice, so it is a poor instrument to practise with."
	author="Aphex Twin"
	citation="interview, 1995"
/>
<Blockquote.Root
	quote="The computer can never play the same way twice."
	author="Aphex Twin"
	icon={false}
/>
```

- `rules` — the left-rule axis, from strong to no rule at all.

```svelte
<script>
	import { Blockquote } from '@fractaldesign/fractalsvelte-ui/blockquote';
	const quote = 'A drum machine is a metronome with opinions.';
</script>

<Blockquote.Root border="border-strong" {quote} author="Aphex Twin" />
<Blockquote.Root border="border-subtle" {quote} author="Aphex Twin" />
<Blockquote.Root border="border-dashed" {quote} author="Aphex Twin" />
<Blockquote.Root border="border-none" {quote} author="Aphex Twin" />
```

- `accent` — the glyph accent steps and dropping the icon entirely.

```svelte
<script>
	import { Blockquote } from '@fractaldesign/fractalsvelte-ui/blockquote';
	const quote = 'The computer can never play the same way twice.';
</script>

<Blockquote.Root accent="theme" {quote} author="Aphex Twin" />
<Blockquote.Root accent="theme-up" {quote} author="Aphex Twin" />
<Blockquote.Root accent="theme-down" {quote} author="Aphex Twin" />
<Blockquote.Root icon={false} {quote} author="Aphex Twin" />
```

- `rich` — children and an `authorSnippet` in place of the plain strings.

```svelte
<script>
	import { Blockquote } from '@fractaldesign/fractalsvelte-ui/blockquote';
</script>

{#snippet authorByline()}
	<span class="weight-700">Aphex Twin via a tape loop</span>
{/snippet}

<Blockquote.Root authorSnippet={authorByline} quote="The computer can never play the same way twice." textSize="text-bs" />
<Blockquote.Root author="Aphex Twin">
	<p>Recorded onto a loop of tape, then transcribed back by hand.</p>
</Blockquote.Root>
```
