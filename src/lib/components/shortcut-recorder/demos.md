# ShortcutRecorder demos

Every entry is one `PreviewStage` on `/components/shortcut-recorder`, tagged `demo="<id>"`.

- `basic` — click-to-record field bound with `bind:value`, showing the canonical string, the structured `detail` and the cleared state.

```svelte
<script lang="ts">
	import { ShortcutRecorder, type ShortcutChord } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';

	let chord = $state('mod+k');
	let detail = $state<ShortcutChord | null>(null);
</script>

<ShortcutRecorder.Root bind:value={chord} bind:detail={detail} label="Command palette">
	<ShortcutRecorder.Clear />
</ShortcutRecorder.Root>
```

- `guardrails` — `requireModifier`, a `reserved` list and a `disabled` recorder, with the rejection message surfaced by the hint line.

```svelte
<script>
	import { ShortcutRecorder } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';

	let quick = $state('');
	const RESERVED = ['mod+k', 'mod+shift+p'];
</script>

<ShortcutRecorder.Root bind:value={quick} label="Quick action" requireModifier reserved={RESERVED}>
	<ShortcutRecorder.Clear />
</ShortcutRecorder.Root>
<ShortcutRecorder.Root value="mod+shift+p" label="System shortcut" disabled />
```

- `platform-glyphs` — the same stored chord rendered under `platform="mac"` and `platform="other"` to compare the normalised glyph sets.

```svelte
<script>
	import { ShortcutRecorder } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';

	let chord = $state('mod+shift+k');
</script>

<ShortcutRecorder.Root bind:value={chord} platform="mac" label="Palette on macOS" showHint={false} />
<ShortcutRecorder.Root bind:value={chord} platform="other" label="Palette on Windows" showHint={false} />
```

- `custom-slots` — `Trigger` children snippet, a standalone `Chord` reading its own `value`, and a `Hint` with a fixed tone.

```svelte
<script>
	import { ShortcutRecorder } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';

	let chord = $state('');
</script>

{#snippet body(recording)}
	<span>{recording ? 'Listening' : chord || 'Record'}</span>
{/snippet}

<ShortcutRecorder.Root bind:value={chord} showTrigger={false} placeholder="Unbound">
	<ShortcutRecorder.Trigger children={body} />
	<ShortcutRecorder.Hint tone="info" />
	<ShortcutRecorder.Clear />
</ShortcutRecorder.Root>
<ShortcutRecorder.Chord value="mod+shift+p" platform="mac" />
```
