# Provider API

## Provider.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `defaultPortalTo` | `Element \| string` | `—` | Default DOM target used by portaled overlay components. |
| `defaultLocale` | `string` | `—` | Default locale passed down to localized Bits UI primitives. |
| `delayDuration` | `number` | `300` | Default hover delay in milliseconds before tooltips open. |
| `skipDelayDuration` | `number` | `300` | Grace window in milliseconds when moving between tooltip triggers. |
| `disableHoverableContent` | `true \| false` | `false` | Closes tooltips immediately when moving the pointer over tooltip content. |
| `children` | `Snippet` | `—` | Application subtree wrapped by the provider. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
