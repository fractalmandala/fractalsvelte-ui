# ImageCropper demos

Each entry is one `PreviewStage` on `/components/image-cropper`, tagged `demo="<id>"`.

- `free` — unrestricted crop rectangle with corner handles, pan, and scrim.

```svelte
<script>
	import { ImageCropper } from '@fractaldesign/fractalsvelte-ui/image-cropper';
</script>

<ImageCropper.Root>
	<ImageCropper.Viewport frame="16-9" shape="modern">
		<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
		<ImageCropper.Selection>
			<ImageCropper.Handle corner="top-left" />
			<ImageCropper.Handle corner="top-right" />
			<ImageCropper.Handle corner="bottom-left" />
			<ImageCropper.Handle corner="bottom-right" />
		</ImageCropper.Selection>
	</ImageCropper.Viewport>
</ImageCropper.Root>
```

- `aspects` — portrait and square aspect locks side by side.

```svelte
<script>
	import { ImageCropper } from '@fractaldesign/fractalsvelte-ui/image-cropper';
</script>

{#each ['3-4', '1-1'] as lock (lock)}
	<ImageCropper.Root aspect={lock}>
		<ImageCropper.Viewport height="h-xl">
			<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
			<ImageCropper.Selection>
				<ImageCropper.Handle corner="top-left" />
				<ImageCropper.Handle corner="bottom-right" />
			</ImageCropper.Selection>
		</ImageCropper.Viewport>
	</ImageCropper.Root>
{/each}
```

- `grid` — rule-of-thirds grid over a 4-3 locked crop.

```svelte
<script>
	import { ImageCropper } from '@fractaldesign/fractalsvelte-ui/image-cropper';
</script>

<ImageCropper.Root aspect="4-3" grid scrim>
	<ImageCropper.Viewport height="h-xl">
		<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
		<ImageCropper.Selection>
			<ImageCropper.Handle corner="top-left" />
			<ImageCropper.Handle corner="top-right" />
			<ImageCropper.Handle corner="bottom-left" />
			<ImageCropper.Handle corner="bottom-right" />
		</ImageCropper.Selection>
	</ImageCropper.Viewport>
</ImageCropper.Root>
```

- `controls` — external Slider for zoom, rotate stepper Buttons, and a live crop readout.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { ImageCropper } from '@fractaldesign/fractalsvelte-ui/image-cropper';
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';

	let crop;
	let zoom = $state(1);
	let rotate = $state(0);
</script>

<ImageCropper.Root bind:crop bind:zoom bind:rotate aspect="1-1">
	<ImageCropper.Viewport height="h-xl">
		<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
		<ImageCropper.Selection>
			<ImageCropper.Handle corner="bottom-right" />
		</ImageCropper.Selection>
	</ImageCropper.Viewport>
</ImageCropper.Root>
<Slider.Root type="single" bind:value={zoom} min={1} max={4} step={0.1} />
<Button.Root type="button" variant="outline" onclick={() => (rotate = (rotate + 90) % 360)}>Rotate 90</Button.Root>
<p>{crop?.x} · {crop?.y} · {crop?.width} × {crop?.height}</p>
```
