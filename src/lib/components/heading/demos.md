# Heading demos

Each entry is one `PreviewStage` on `/components/heading`, tagged `demo="<id>"`.

- `levels` — all six levels, each showing the tag it renders and the default size and weight rung.

```svelte
<script>
	import { Heading } from '@fractaldesign/fractalsvelte-ui/heading';
</script>

<Heading.Root level={1}>Level 1 heading</Heading.Root>
<Heading.Root level={2}>Level 2 heading</Heading.Root>
<Heading.Root level={3}>Level 3 heading</Heading.Root>
<Heading.Root level={4}>Level 4 heading</Heading.Root>
<Heading.Root level={5}>Level 5 heading</Heading.Root>
<Heading.Root level={6}>Level 6 heading</Heading.Root>
```

- `scale` — `size` moving the visual scale independently of the semantic `level`.

```svelte
<script>
	import { Heading } from '@fractaldesign/fractalsvelte-ui/heading';
</script>

<Heading.Root level={3} size={1}>h3 styled as level 1</Heading.Root>
<Heading.Root level={3} size={3}>h3 styled as level 3</Heading.Root>
<Heading.Root level={3} size={5}>h3 styled as level 5</Heading.Root>
<Heading.Root level={3} size={6}>h3 styled as level 6</Heading.Root>
```

- `overrides` — explicit `textSize`, `weight` and `tracking` replacing the per-level defaults.

```svelte
<script>
	import { Heading } from '@fractaldesign/fractalsvelte-ui/heading';
</script>

<Heading.Root level={4} textSize="text-xl" weight="weight-700">text-xl weight-700</Heading.Root>
<Heading.Root level={4} textSize="text-3xl">text-3xl</Heading.Root>
<Heading.Root level={4} textSize="text-2xl" weight="weight-300">weight-300</Heading.Root>
<Heading.Root level={4} textSize="text-2xl" tracking="ls-wide-xl">ls-wide-xl</Heading.Root>
```

- `eyebrow` — a small heading dressed as an uppercase eyebrow through `class` and `tracking`.

```svelte
<script>
	import { Heading } from '@fractaldesign/fractalsvelte-ui/heading';
</script>

<Heading.Root level={2} size={6} tracking="ls-wide-xl" class="tt-u text-secondary">
	Release notes
</Heading.Root>
<Heading.Root level={2} class="ls-tight-lg">Nothing was letter-spaced by hand</Heading.Root>
```
