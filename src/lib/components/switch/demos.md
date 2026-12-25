# Switch demos

Every entry is one `PreviewStage` on `/components/switch`, tagged `demo="<id>"`.

- `states` — interactive off and on switches alongside disabled off and disabled on states.

```svelte
<script>
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	let enabled = $state(false);
</script>

<Switch.Root bind:checked={enabled} />
<Switch.Root checked />
<Switch.Root disabled />
<Switch.Root checked disabled />
```

- `settings-list` — labelled settings rows with live status pills.

```svelte
<script>
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	let releaseAlerts = $state(true);
</script>

<div class="row xbetween ycenter gap-sm">
	<Label.Root>Release alerts</Label.Root>
	<Switch.Root bind:checked={releaseAlerts} />
</div>
```
