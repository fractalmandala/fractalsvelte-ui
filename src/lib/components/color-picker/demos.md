# ColorPicker demos

Every entry is one `PreviewStage` on `/components/color-picker`, tagged `demo="<id>"`.

- `basic` — native colour well plus live hex text field bound to one shared value.

```svelte
<script>
	import { ColorPicker } from '@fractaldesign/fractalsvelte-ui/color-picker';
	let accent = $state('#10b981');
</script>

<ColorPicker.Root bind:value={accent}>
	<ColorPicker.Native />
	<ColorPicker.Input />
</ColorPicker.Root>
<p>value: {accent}</p>
```

- `sizes` — height and shape rungs across the native swatch and hex field.

```svelte
<script>
	import { ColorPicker } from '@fractaldesign/fractalsvelte-ui/color-picker';
	let rowA = $state('#3b82f6');
	let rowB = $state('#8b5cf6');
</script>

<ColorPicker.Root bind:value={rowA} size="h-md" shape="mincurved">
	<ColorPicker.Native />
	<ColorPicker.Input />
</ColorPicker.Root>
<ColorPicker.Root bind:value={rowB} size="h-xl" shape="curved">
	<ColorPicker.Native />
	<ColorPicker.Input />
</ColorPicker.Root>
```

- `form-field` — named hidden input so the colour submits with a native form.

```svelte
<script>
	import { ColorPicker } from '@fractaldesign/fractalsvelte-ui/color-picker';
	let formColor = $state('#f59e0b');
</script>

<form onsubmit={(event) => event.preventDefault()} class="row wrap ycenter gap-sm">
	<ColorPicker.Root bind:value={formColor} name="accent">
		<ColorPicker.Native />
		<ColorPicker.Input />
	</ColorPicker.Root>
	<button type="submit">Submit</button>
</form>
```
