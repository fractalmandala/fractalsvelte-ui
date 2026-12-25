# Badge Demos

- `variants` — All semantic badge variants.

```svelte
<script>
	import { Badge } from '@fractaldesign/fractalsvelte-ui/badge';
</script>

<Badge.Root variant="primary">primary</Badge.Root>
<Badge.Root variant="secondary">secondary</Badge.Root>
<Badge.Root variant="themed">themed</Badge.Root>
<Badge.Root variant="outline">outline</Badge.Root>
<Badge.Root variant="neutral">neutral</Badge.Root>
```

- `tones` — Status tones across neutral, info, success, warning, and danger.

```svelte
<script>
	import { Badge } from '@fractaldesign/fractalsvelte-ui/badge';
</script>

<Badge.Root tone="neutral">neutral</Badge.Root>
<Badge.Root tone="info">info</Badge.Root>
<Badge.Root tone="success">success</Badge.Root>
<Badge.Root tone="warning">warning</Badge.Root>
<Badge.Root tone="danger">danger</Badge.Root>
```

- `shapes` — Control shapes from sharp `rect` to pill `round`.

```svelte
<script>
	import { Badge } from '@fractaldesign/fractalsvelte-ui/badge';
</script>

<Badge.Root variant="outline" shape="rect">rect</Badge.Root>
<Badge.Root variant="outline" shape="mincurved">mincurved</Badge.Root>
<Badge.Root variant="outline" shape="modern">modern</Badge.Root>
<Badge.Root variant="outline" shape="curved">curved</Badge.Root>
<Badge.Root variant="outline" shape="round">round</Badge.Root>
```
