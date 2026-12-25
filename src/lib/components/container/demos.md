# Container demos

Each entry is one `PreviewStage` on `/components/container`, tagged `demo="<id>"`.

- `sizes` — centred containers clamped at three different measure steps.

```svelte
<script>
	import { Container } from '@fractaldesign/fractalsvelte-ui/container';
</script>

<Container.Root size="measure-sm">
	<div class="elevated modern pad-md text-sm wfull">measure-sm</div>
</Container.Root>
<Container.Root size="measure-xl">
	<div class="elevated modern pad-md text-sm wfull">measure-xl</div>
</Container.Root>
<Container.Root size="measure-3xl">
	<div class="elevated modern pad-md text-sm wfull">measure-3xl</div>
</Container.Root>
```

- `fluid` — an uncapped `measure-full` container filling the available line.

```svelte
<script>
	import { Container } from '@fractaldesign/fractalsvelte-ui/container';
</script>

<Container.Root size="measure-full">
	<div class="elevated modern pad-md text-sm wfull">Full-bleed content, capped only by the page.</div>
</Container.Root>
```

- `stacking` — gap and pad composing inside a container of stacked blocks.

```svelte
<script>
	import { Container } from '@fractaldesign/fractalsvelte-ui/container';
</script>

<Container.Root size="measure-lg" gap="gap-md" pad="pad-lg">
	<div class="elevated modern pad-md text-sm">First block</div>
	<div class="elevated modern pad-md text-sm">Second block</div>
	<div class="elevated modern pad-md text-sm">Third block</div>
</Container.Root>
```
