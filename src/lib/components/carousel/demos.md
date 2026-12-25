# Carousel demos

Every entry is one `PreviewStage` on `/components/carousel`, tagged `demo="<id>"`.

- `basic` — single-slide rail with arrow buttons, pips and a spring-loaded pip.

```svelte
<script>
	import { Carousel } from '@fractaldesign/fractalsvelte-ui/carousel';

	let index = $state(0);
</script>

<Carousel.Root bind:index label="Postcards">
	<div class="row ycenter gap-sm wfull min0">
		<Carousel.Previous />
		<Carousel.Track class="grow">
			<Carousel.Slide>Slide 1</Carousel.Slide>
			<Carousel.Slide>Slide 2</Carousel.Slide>
			<Carousel.Slide>Slide 3</Carousel.Slide>
		</Carousel.Track>
		<Carousel.Next />
	</div>
	<Carousel.Pips />
</Carousel.Root>
```

- `per-view` — three slides per view at fixed widths, pips only, no arrows.

```svelte
<script>
	import { Carousel } from '@fractaldesign/fractalsvelte-ui/carousel';
</script>

<Carousel.Root perView={3} label="Gallery">
	<Carousel.Track>
		<Carousel.Slide label="Gallery card 1">1</Carousel.Slide>
		<Carousel.Slide label="Gallery card 2">2</Carousel.Slide>
		<Carousel.Slide label="Gallery card 3">3</Carousel.Slide>
		<Carousel.Slide label="Gallery card 4">4</Carousel.Slide>
	</Carousel.Track>
	<Carousel.Pips />
</Carousel.Root>
```

- `autoplay-loop` — looping autoplay at a custom interval that pauses on hover and focus.

```svelte
<script>
	import { Carousel } from '@fractaldesign/fractalsvelte-ui/carousel';
</script>

<Carousel.Root loop autoplay={2200} label="Slideshows">
	<Carousel.Track>
		<Carousel.Slide label="Alpha">Alpha</Carousel.Slide>
		<Carousel.Slide label="Beta">Beta</Carousel.Slide>
		<Carousel.Slide label="Gamma">Gamma</Carousel.Slide>
	</Carousel.Track>
	<Carousel.Pips />
</Carousel.Root>
```

- `still-drag` — bare draggable reel with uneven slide widths and no controls at all.

```svelte
<script>
	import { Carousel } from '@fractaldesign/fractalsvelte-ui/carousel';
</script>

<Carousel.Root label="Strip">
	<Carousel.Track gap="gap-sm">
		<Carousel.Slide width="wmin-sm wmax">A</Carousel.Slide>
		<Carousel.Slide width="wmin-md wmax">B</Carousel.Slide>
		<Carousel.Slide width="wmin-sm wmax">C</Carousel.Slide>
	</Carousel.Track>
</Carousel.Root>
```
