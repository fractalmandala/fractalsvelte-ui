# Copy Button Demos

Every entry is one `PreviewStage` on `/components/copy-button`, tagged `demo="<id>"`.

- `icon-only` — square icon buttons that morph to a check while copied, with a live readout.

```svelte
<script>
	import { CopyButton } from '@fractaldesign/fractalsvelte-ui/copy-button';

	let lastCopied = $state('nothing yet');
</script>

<CopyButton.Root text="pnpm add @fractaldesign/fractalsvelte-ui" label="Copy install command" onCopy={(v) => (lastCopied = v)} />
<CopyButton.Root text={() => new Date().toLocaleTimeString()} label="Copy timestamp" variant="outline" onCopy={(v) => (lastCopied = v)} />

<span>Last: {lastCopied}</span>
```

- `with-label` — labelled buttons whose children swap to the copied label for one second.

```svelte
<script>
	import { CopyButton } from '@fractaldesign/fractalsvelte-ui/copy-button';
</script>

<CopyButton.Root text="fractalstyler" copiedLabel="Copied!" timeout={1000}>
	<span>Copy token name</span>
</CopyButton.Root>

<CopyButton.Root text="data-demo" variant="primary" shape="round" copiedLabel="Done">
	<span>Copy attribute</span>
</CopyButton.Root>
```

- `feedback-log` — `onCopy` events recorded in a capped log strip.

```svelte
<script>
	import { CopyButton } from '@fractaldesign/fractalsvelte-ui/copy-button';

	let logs = $state([]);
	const logCopy = (value) => (logs = [`copied: ${value}`, ...logs].slice(0, 5));
</script>

<CopyButton.Root text="gap-bs" size="h-sm" onCopy={logCopy} />
<CopyButton.Root text="pad-md" size="h-sm" onCopy={logCopy} />

{#each logs as line (line)}
	<p>{line}</p>
{/each}
```
