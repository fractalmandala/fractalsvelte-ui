# Banner demos

Every entry is one `PreviewStage` on `/components/banner`, tagged `demo="<id>"`.

- `basic` — a plain info strip with `Media`, a titled `Content` block and the default modern shape; the minimal page-level announcement.

```svelte
<script>
	import { Banner } from '@fractaldesign/fractalsvelte-ui/banner';
</script>

<Banner.Root>
	<Banner.Media />
	<Banner.Content title="Scheduled maintenance">
		<span>Local saving keeps working; sync resumes after.</span>
	</Banner.Content>
</Banner.Root>
```

- `tones` — all five tones stacked in one column to compare the filled surfaces and the tone-mapped glyphs.

```svelte
<script>
	import { BANNER_TONES, Banner } from '@fractaldesign/fractalsvelte-ui/banner';
</script>

{#each BANNER_TONES as tone (tone)}
	<Banner.Root {tone} size="sm">
		<Banner.Media />
		<Banner.Content title="Announcement" />
	</Banner.Root>
{/each}
```

- `dismissible` — `dismissible` plus `bind:open`: close button, Escape and an event log, with a restore action once dismissed.

```svelte
<script>
	import { Banner } from '@fractaldesign/fractalsvelte-ui/banner';
	let open = $state(true);
</script>

{#if !open}
	<button type="button" onclick={() => (open = true)}>Restore banner</button>
{/if}
<Banner.Root tone="warning" dismissible bind:open={open}>
	<Banner.Media />
	<Banner.Content title="Storage is almost full" />
</Banner.Root>
```

- `sticky` — a `sticky` strip inside the stage's own scroll region above a tall body of text.

```svelte
<script>
	import { luMegaphone } from '@fractaldesign/icons/lucide';
	import { Banner } from '@fractaldesign/fractalsvelte-ui/banner';
</script>

<Banner.Root tone="neutral" sticky size="sm">
	<Banner.Media icon={luMegaphone} />
	<Banner.Content title="Maintenance Saturday 02:00–04:00 UTC" />
</Banner.Root>
```

- `actions` — a success strip whose `Actions` row carries a primary button and a quiet link next to the content.

```svelte
<script>
	import { Banner } from '@fractaldesign/fractalsvelte-ui/banner';
</script>

<Banner.Root tone="success" size="lg">
	<Banner.Media />
	<Banner.Content title="Import finished" />
	<Banner.Actions>
		<button type="button">View report</button>
		<button type="button">Not now</button>
	</Banner.Actions>
</Banner.Root>
```

- `custom-media` — the `leading` snippet with a custom `icon` override on `Media` and a `tone` override, proving both glyph seams.

```svelte
<script>
	import { luMegaphone } from '@fractaldesign/icons/lucide';
	import { Banner } from '@fractaldesign/fractalsvelte-ui/banner';
</script>

{#snippet flag()}
	<span>beta</span>
{/snippet}

<Banner.Root tone="neutral" leading={flag}>
	<Banner.Media icon={luMegaphone} tone="info" />
	<Banner.Content title="Shared workspaces are in beta" />
</Banner.Root>
```
