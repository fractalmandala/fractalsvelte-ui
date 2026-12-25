# Icon demos

Each entry is one `PreviewStage` on `/components/icon`, tagged `demo="<id>"`.

- `sizes` — the height ladder next to `inherit`, which follows the surrounding text.

```svelte
<script>
	import { luRocket, luStar } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
</script>

<Icon.Root icon={luRocket} size="h-md" />
<Icon.Root icon={luRocket} size="h-xl" />
<Icon.Root icon={luRocket} size="h-2xl" />
<Icon.Root icon={luStar} size="inherit" textSize="text-lg" />
```

- `tones` — the semantic tone steps against an untinted glyph that inherits `currentColor`.

```svelte
<script>
	import { luShieldCheck } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
</script>

<Icon.Root icon={luShieldCheck} size="h-bs" tone="neutral" />
<Icon.Root icon={luShieldCheck} size="h-bs" tone="info" />
<Icon.Root icon={luShieldCheck} size="h-bs" tone="success" />
<Icon.Root icon={luShieldCheck} size="h-bs" tone="warning" />
<Icon.Root icon={luShieldCheck} size="h-bs" tone="danger" />
<Icon.Root icon={luShieldCheck} size="h-bs" />
```

- `weights` — `light` / `regular` / `bold` stroke rewriting on the same lucide glyph.

```svelte
<script>
	import { luBell } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
</script>

<Icon.Root icon={luBell} size="h-xl" weight="light" />
<Icon.Root icon={luBell} size="h-xl" weight="regular" />
<Icon.Root icon={luBell} size="h-xl" weight="bold" />
<Icon.Root icon={luBell} size="h-xl" motion="spin" tone="warning" label="Working" />
```

- `in-text` — labelled and decorative icons inside sentences and beside a button-sized label.

```svelte
<script>
	import { luBell } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
</script>

<p>
	Notifications
	<Icon.Root icon={luBell} size="inherit" textSize="text-md" label="3 unread" />
	are read out, while a repeating affordance stays decorative:
	<Icon.Root icon={luBell} size="inherit" textSize="text-md" decorative />
</p>
```
