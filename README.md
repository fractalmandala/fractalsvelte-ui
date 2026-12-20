# @fractaldesign/fractalsvelte-ui

Zero-CSS accessible Svelte 5 compound component library built on [Bits UI](https://bits-ui.com) and styled strictly with [`@fractaldesign/fractalstyler`](https://www.npmjs.com/package/@fractaldesign/fractalstyler).

## Install

```bash
pnpm add @fractaldesign/fractalsvelte-ui @fractaldesign/fractalstyler
```

Import Fractalstyler's stylesheet once in your app entry (no separate CSS from `fractalsvelte-ui` is required):

```ts
import '@fractaldesign/fractalstyler/styles';
```

## Usage

Every component family exports a compound namespace from both the root barrel and its own subpath entry point:

```svelte
<script lang="ts">
	import { Collapsible } from '@fractaldesign/fractalsvelte-ui/collapsible';
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<Collapsible.Root>
	<Collapsible.Trigger>Details</Collapsible.Trigger>
	<Collapsible.Content>Zero-CSS disclosure powered by Bits UI + Fractalstyler.</Collapsible.Content>
</Collapsible.Root>
```

## Verification

```bash
pnpm run verify   # svelte-check + fractalstyler lint + gate.ts + svelte-package + publint
pnpm run build    # static workbench build + package dist
```
