# @fractaldesign/fractalsvelte-ui

Accessible Svelte 5 UI component library (55 components) built on [bits-ui](https://bits-ui.com) and styled exclusively with `@fractaldesign/fractalstyler`.

## Install

```sh
pnpm add @fractaldesign/fractalsvelte-ui @fractaldesign/fractalstyler
```

## Setup

Import fractalstyler and the component styles once in your root layout (`src/routes/+layout.svelte`):

```svelte
<script lang="ts">
	import '@fractaldesign/fractalstyler/styles';
	import '@fractaldesign/fractalsvelte-ui/styles';
	import { Toaster } from '@fractaldesign/fractalsvelte-ui';

	let { children } = $props();
</script>

{@render children()}
<Toaster />
```

## Usage

```svelte
<script lang="ts">
	import { Accordion, Button, Card } from '@fractaldesign/fractalsvelte-ui';
</script>

<Card surface="elevated" shape="modern" title="Project">
	<Button variant="primary" size="h-lg" shape="modern">Save changes</Button>
</Card>
```

## Development

```sh
pnpm dev        # local docs & component showcase
pnpm check      # svelte-check + fractalstyler-lint
pnpm build      # build static docs (build/) + library package (dist/)
pnpm prepack    # build publishable library (dist/) + publint
```
