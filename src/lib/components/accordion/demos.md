# Accordion demos

Every entry is one `PreviewStage` on `/components/accordion`, tagged `demo="<id>"`.

- `single` — `type="single"` accordion keeping one item expanded at a time.

```svelte
<script>
	import { Accordion } from '@fractaldesign/fractalsvelte-ui/accordion';
	let open = $state('overview');
</script>

<Accordion.Root type="single" bind:value={open}>
	<Accordion.Item value="overview">
		<Accordion.Header>
			<Accordion.Trigger>What does fractalsvelte-ui provide?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>
			<p>Styled Svelte 5 compound components powered by Bits UI behavior.</p>
		</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="styling">
		<Accordion.Header>
			<Accordion.Trigger>Does it ship custom stylesheets?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>
			<p>No. Everything styles through @fractaldesign/fractalstyler.</p>
		</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
```

- `multiple` — `type="multiple"` accordion allowing several open sections and bulk Expand/Collapse All actions.

```svelte
<script>
	import { Accordion } from '@fractaldesign/fractalsvelte-ui/accordion';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	const values = ['overview', 'keyboard'];
	let open = $state(['overview']);
</script>

<Button.Root size="h-bs" variant="outline" onclick={() => (open = values)}>Expand All</Button.Root>
<Button.Root size="h-bs" variant="outline" onclick={() => (open = [])}>Collapse All</Button.Root>
<Accordion.Root type="multiple" bind:value={open}>
	<Accordion.Item value="overview">
		<Accordion.Header>
			<Accordion.Trigger>Overview</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>Compound components with typed props.</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="keyboard">
		<Accordion.Header>
			<Accordion.Trigger>Keyboard navigation</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>Arrow keys move between headers.</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
```

- `disabled` — accordion with one disabled item plus a toggle to disable the entire group.

```svelte
<script>
	import { Accordion } from '@fractaldesign/fractalsvelte-ui/accordion';
	let open = $state('overview');
	let lockAll = $state(false);
</script>

<input type="checkbox" bind:checked={lockAll} />
<Accordion.Root type="single" bind:value={open} disabled={lockAll}>
	<Accordion.Item value="overview">
		<Accordion.Header>
			<Accordion.Trigger>Overview</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>Opens while the group is enabled.</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="styling" disabled>
		<Accordion.Header>
			<Accordion.Trigger>Styling</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Content>Always locked.</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
```
