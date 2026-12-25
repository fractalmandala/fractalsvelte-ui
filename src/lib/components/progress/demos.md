# Progress demos

Every entry is one `PreviewStage` on `/components/progress`, tagged `demo="<id>"`.

- `values` — progress tracks across 0%, 40%, 75%, and 100% with interactive +15% and Reset buttons.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Progress } from '@fractaldesign/fractalsvelte-ui/progress';

	let value = $state(45);
</script>

<Progress.Root value={value} aria-label="Upload progress" />
<Progress.Root value={0} aria-label="Idle" />
<Progress.Root value={40} aria-label="Running" />
<Progress.Root value={75} aria-label="Running" />
<Progress.Root value={100} aria-label="Complete" />
<Button.Root variant="outline" size="h-bs" onclick={() => (value = Math.min(100, value + 15))}>+15%</Button.Root>
<Button.Root variant="outline" size="h-bs" onclick={() => (value = 0)}>Reset</Button.Root>
```

- `indeterminate` — indeterminate loading bar when `value={null}`.

```svelte
<script>
	import { Progress } from '@fractaldesign/fractalsvelte-ui/progress';
</script>

<Progress.Root value={null} aria-label="Indeterminate sync" />
```

- `tones` — all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Progress } from '@fractaldesign/fractalsvelte-ui/progress';
</script>

<Progress.Root value={70} tone="neutral" />
<Progress.Root value={70} tone="info" />
<Progress.Root value={70} tone="success" />
<Progress.Root value={70} tone="warning" />
<Progress.Root value={70} tone="danger" />
```

- `sizes-and-shapes` — height steps and corner shapes side by side.

```svelte
<script>
	import { Progress } from '@fractaldesign/fractalsvelte-ui/progress';
</script>

<Progress.Root value={65} size="h-xs" />
<Progress.Root value={65} size="h-sm" />
<Progress.Root value={65} size="h-md" />
<Progress.Root value={65} size="h-bs" />

<Progress.Root value={65} size="h-sm" shape="rect" />
<Progress.Root value={65} size="h-sm" shape="mincurved" />
<Progress.Root value={65} size="h-sm" shape="modern" />
<Progress.Root value={65} size="h-sm" shape="curved" />
<Progress.Root value={65} size="h-sm" shape="round" />
```
