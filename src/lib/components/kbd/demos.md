# Kbd Demos

- `shortcuts` — Single keys and modifier chords.

```svelte
<script>
	import { Kbd } from '@fractaldesign/fractalsvelte-ui/kbd';
</script>

<span><Kbd.Root>⌘</Kbd.Root><Kbd.Root>K</Kbd.Root></span>
<span><Kbd.Root>⇧</Kbd.Root><Kbd.Root>⌘</Kbd.Root><Kbd.Root>P</Kbd.Root></span>
<Kbd.Root>Esc</Kbd.Root>
```

- `sizes` — Keycap size rungs.

```svelte
<script>
	import { Kbd } from '@fractaldesign/fractalsvelte-ui/kbd';
</script>

<Kbd.Root size="h-xs">⌘1</Kbd.Root>
<Kbd.Root size="h-sm">⌘2</Kbd.Root>
<Kbd.Root size="h-md" textSize="text-sm">⌘3</Kbd.Root>
```
