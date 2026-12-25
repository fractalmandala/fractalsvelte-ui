# Toggle demos

Every entry is one `PreviewStage` on `/components/toggle`, tagged `demo="<id>"`.

- `states` — off, pressed, disabled off, and disabled pressed toggles.

```svelte
<script>
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';

	let pressed = $state(false);
</script>

<Toggle.Root bind:pressed>{pressed ? 'Pressed' : 'Off'}</Toggle.Root>
<Toggle.Root pressed>On</Toggle.Root>
<Toggle.Root disabled>Disabled off</Toggle.Root>
<Toggle.Root pressed disabled>Disabled on</Toggle.Root>
```

- `variants` — all 11 visual variants side by side.

```svelte
<script>
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';
	import { VARIANTS } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each VARIANTS as variant}
	<Toggle.Root {variant}>{variant}</Toggle.Root>
	<Toggle.Root {variant} pressed>{variant}</Toggle.Root>
{/each}
```

- `sizes` — every height step from `h-xs` to `h-3xl`.

```svelte
<script>
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';
	import { SIZES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each SIZES as size}
	<Toggle.Root {size} pressed>{size}</Toggle.Root>
{/each}
```

- `shapes` — every corner shape from `rect` to `round`.

```svelte
<script>
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';
	import { CONTROL_SHAPES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each CONTROL_SHAPES as shape}
	<Toggle.Root {shape} pressed>{shape}</Toggle.Root>
{/each}
```

- `tones` — all 5 status tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
</script>

{#each TONES as tone}
	<Toggle.Root {tone} pressed>{tone}</Toggle.Root>
{/each}
```

- `icon-only` — square icon-only toggles for formatting controls.

```svelte
<script>
	import { Icon } from '@fractaldesign/icons';
	import { luBold, luItalic, luUnderline } from '@fractaldesign/icons/lucide';
	import { Toggle } from '@fractaldesign/fractalsvelte-ui/toggle';

	let boldOn = $state(true);
</script>

<Toggle.Root iconOnly bind:pressed={boldOn} aria-label="Toggle bold"><Icon icon={luBold} size={14} /></Toggle.Root>
<Toggle.Root iconOnly aria-label="Toggle italic"><Icon icon={luItalic} size={14} /></Toggle.Root>
<Toggle.Root iconOnly aria-label="Toggle underline"><Icon icon={luUnderline} size={14} /></Toggle.Root>
```
