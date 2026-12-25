# Breadcrumb demos

Every entry is one `PreviewStage` on `/components/breadcrumb`, tagged `demo="<id>"`.

- `basic` — a four level trail of anchors; the last crumb resolves to `aria-current="page"` on its own and a readout prints the resolved ordinal, total and current label.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';
</script>

<Breadcrumb.Root>
	<Breadcrumb.Item value="docs" label="Docs" href="#docs" />
	<Breadcrumb.Item value="guides" label="Guides" href="#guides" />
	<Breadcrumb.Item value="patterns" label="Patterns" href="#patterns" />
	<Breadcrumb.Item value="trails" label="Trails" href="#trails" />
</Breadcrumb.Root>
```

- `separators` — a trail-wide dot separator, one crumb overriding it with a slash glyph, and buttons cycling `separatorSpacing` through `BREADCRUMB_SEPARATOR_SPACINGS`.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';
</script>

{#snippet dot()}<span>•</span>{/snippet}
{#snippet slash()}<span>/</span>{/snippet}

<Breadcrumb.Root separator={dot} separatorSpacing="mx-sm" ariaLabel="Docs trail">
	<Breadcrumb.Item value="docs" label="Docs" href="#docs" />
	<Breadcrumb.Item value="guides" label="Guides" href="#guides" separator={slash} />
	<Breadcrumb.Item value="trails" label="Trails" href="#trails" />
</Breadcrumb.Root>
```

- `collapsing` — eight crumbs against `maxItems={4}`: the middle hides behind the ellipsis toggle, the first crumb and the tail always survive, and expanding is one-way until the page resets it.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';
</script>

<Breadcrumb.Root maxItems={4} ariaLabel="Folder path">
	<Breadcrumb.Item value="vault" label="Vault" href="#vault" />
	<Breadcrumb.Item value="projects" label="Projects" href="#projects" />
	<Breadcrumb.Item value="src" label="src" href="#src" />
	<Breadcrumb.Item value="lib" label="lib" href="#lib" />
	<Breadcrumb.Item value="index" label="index.ts" href="#index" />
</Breadcrumb.Root>
```

- `controlled` — the page owns `bind:expanded` plus a `maxItems` stepper, and `onExpandedChange` / `onKeydown` both write to the event log.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';

	let expanded = $state(false);
</script>

<Breadcrumb.Root maxItems={3} bind:expanded onKeydown={(e) => e.preventDefault()}>
	<Breadcrumb.Item value="vault" label="Vault" href="#vault" />
	<Breadcrumb.Item value="src" label="src" href="#src" />
	<Breadcrumb.Item value="lib" label="lib" href="#lib" />
	<Breadcrumb.Item value="index" label="index.ts" href="#index" />
</Breadcrumb.Root>
```

- `states` — a disabled crumb, a truncated long label capped by a width class, a current crumb rendered as a button and another kept as a live link, plus per-crumb `leading` glyphs.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';
</script>

{#snippet folder()}<span>▸</span>{/snippet}

<Breadcrumb.Root ariaLabel="Archive trail">
	<Breadcrumb.Item value="vault" label="Vault" href="#vault" leading={folder} />
	<Breadcrumb.Item value="archive" label="Archive" href="#archive" disabled />
	<Breadcrumb.Item value="long" label="2026-12-24 wave seventy eight" href="#long" truncate class="width-sm" />
	<Breadcrumb.Item value="setup" label="Setup" current />
</Breadcrumb.Root>
```

- `composition` — `leading` slot content on the root, `children` overrides inside crumb faces, and the same trail at three `textSize` steps.

```svelte
<script>
	import { Breadcrumb } from '@fractaldesign/fractalsvelte-ui/breadcrumb';
</script>

{#snippet path()}<span>Path</span>{/snippet}

<Breadcrumb.Root leading={path} textSize="text-xs" ariaLabel="Composed trail">
	<Breadcrumb.Item value="docs" label="Docs" href="#docs" />
	<Breadcrumb.Item value="guides" href="#guides">
		<span>Guides</span>
	</Breadcrumb.Item>
	<Breadcrumb.Item value="trails" label="Trails" href="#trails" />
</Breadcrumb.Root>
```
