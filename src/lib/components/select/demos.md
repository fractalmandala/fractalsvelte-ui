# Select demos

Every entry is one `PreviewStage` on `/components/select`, tagged `demo="<id>"`.

- `single` — single-value option picker using `Select.Value` placeholder and live selection readout.

```svelte
<script>
	import { Select } from '@fractaldesign/fractalsvelte-ui/select';
	const items = [
		{ value: 'svelte', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'vite', label: 'Vite' }
	];
	let framework = $state('svelte');
</script>

<Select.Root type="single" bind:value={framework} {items}>
	<Select.Trigger>
		<Select.Value placeholder="Choose framework..." />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content width="width-sm">
			<Select.Viewport>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label} />
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
<span>Selected value: {framework || 'none'}</span>
```

- `multiple` — multi-selection dropdown displaying comma-joined active choices and bound array state.

```svelte
<script>
	import { Select } from '@fractaldesign/fractalsvelte-ui/select';
	let deps = $state(['fractalstyler', 'bits-ui']);
</script>

<Select.Root type="multiple" bind:value={deps}>
	<Select.Trigger>
		<Select.Value placeholder="Select dependencies..." />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content>
			<Select.Viewport>
				<Select.Item value="fractalstyler" label="fractalstyler" />
				<Select.Item value="icons" label="icons" />
				<Select.Item value="bits-ui" label="bits-ui" />
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
<span>selected ({deps.length}): {deps.join(', ')}</span>
```

- `groups-and-scroll` — grouped sections inside a scrollable viewport with scroll-up/down indicator buttons.

```svelte
<script>
	import { Select } from '@fractaldesign/fractalsvelte-ui/select';
	let region = $state('ap-south');
</script>

<Select.Root type="single" bind:value={region}>
	<Select.Trigger>
		<Select.Value placeholder="Select deployment region..." />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content width="width-sm">
			<Select.ScrollUpButton />
			<Select.Viewport class="max-h-xs">
				<Select.Group>
					<Select.GroupHeading>Americas</Select.GroupHeading>
					<Select.Item value="us-east" label="US East (N. Virginia)" />
					<Select.Item value="us-west" label="US West (Oregon)" />
				</Select.Group>
				<Select.Group>
					<Select.GroupHeading>Europe &amp; Asia-Pacific</Select.GroupHeading>
					<Select.Item value="ap-south" label="Asia Pacific (Mumbai)" />
				</Select.Group>
			</Select.Viewport>
			<Select.ScrollDownButton />
		</Select.Content>
	</Select.Portal>
</Select.Root>
```

- `surfaces-and-widths` — overlay surfaces (`elevated`, `overlayed`, `paneled`, `glass`) and `width-xs` through `width-md` rungs.

```svelte
<script>
	import { Select } from '@fractaldesign/fractalsvelte-ui/select';
	const surfaces = ['elevated', 'overlayed', 'paneled', 'glass'];
	const widths = ['width-xs', 'width-sm', 'width-md'];
	let surfaceValue = $state('a');
	let widthValue = $state('short');
</script>

{#each surfaces as surface (surface)}
	<Select.Root type="single" bind:value={surfaceValue}>
		<Select.Trigger>{surface}</Select.Trigger>
		<Select.Portal>
			<Select.Content {surface}>
				<Select.Viewport>
					<Select.Item value="a" label="Option Alpha" />
				</Select.Viewport>
			</Select.Content>
		</Select.Portal>
	</Select.Root>
{/each}
{#each widths as width (width)}
	<Select.Root type="single" bind:value={widthValue}>
		<Select.Trigger variant="secondary" size="h-bs">{width}</Select.Trigger>
		<Select.Portal>
			<Select.Content {width}>
				<Select.Viewport>
					<Select.Item value="short" label="Sized with {width}" />
				</Select.Viewport>
			</Select.Content>
		</Select.Portal>
	</Select.Root>
{/each}
```
