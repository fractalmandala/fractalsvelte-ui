# Stepper demos

Every entry is one `PreviewStage` on `/components/stepper`, tagged `demo="<id>"`.

- `wizard` — a four-step checkout wizard: bound `value`, `Stepper.Content` panels and real Back / Continue buttons.

```svelte
<script>
	import { Stepper } from '@fractaldesign/fractalsvelte-ui/stepper';
	let step = $state(0);
</script>

<Stepper.Root bind:value={step} label="Checkout">
	<Stepper.Step label="Cart">
		<Stepper.Trigger />
		<Stepper.Content>
			<button type="button" onclick={() => (step = 1)}>Continue</button>
		</Stepper.Content>
	</Stepper.Step>
	<Stepper.Step label="Shipping">
		<Stepper.Trigger />
		<Stepper.Content>
			<button type="button" onclick={() => (step = 0)}>Back</button>
		</Stepper.Content>
	</Stepper.Step>
</Stepper.Root>
```

- `vertical` — `orientation="vertical"` with the connector rail beside each trigger and per-step status ink.

```svelte
<script>
	import { Stepper } from '@fractaldesign/fractalsvelte-ui/stepper';
	let step = $state(1);
</script>

<Stepper.Root orientation="vertical" bind:value={step} label="Onboarding">
	<Stepper.Step label="Account" completed>
		<Stepper.Trigger indicator={false}>
			<Stepper.Indicator text="A" check={false} />
		</Stepper.Trigger>
	</Stepper.Step>
	<Stepper.Step label="Workspace">
		<Stepper.Trigger />
		<Stepper.Content>
			<p>The current panel is visible; the rest stay mounted.</p>
		</Stepper.Content>
	</Stepper.Step>
</Stepper.Root>
```

- `linear` — `linear` gating, a disabled step, an `error` step and the locked-tab-stop behaviour it produces.

```svelte
<script>
	import { Stepper } from '@fractaldesign/fractalsvelte-ui/stepper';
	let step = $state(0);
</script>

<Stepper.Root bind:value={step} linear label="Verification">
	<Stepper.Step label="Identity" completed>
		<Stepper.Trigger />
	</Stepper.Step>
	<Stepper.Step label="Documents" error>
		<Stepper.Trigger />
	</Stepper.Step>
	<Stepper.Step label="Phone" disabled>
		<Stepper.Trigger />
	</Stepper.Step>
</Stepper.Root>
```

- `controlled` — externally bound index with jump buttons, a live status readout and the roving tab stop described.

```svelte
<script>
	import { Stepper } from '@fractaldesign/fractalsvelte-ui/stepper';
	let step = $state(1);
</script>

<Stepper.Root bind:value={step} dense connectors={false} label="Deploy target">
	<Stepper.Step label="Preview"><Stepper.Trigger /></Stepper.Step>
	<Stepper.Step label="Staging"><Stepper.Trigger /></Stepper.Step>
	<Stepper.Step label="Canary"><Stepper.Trigger textColor="text-warning" /></Stepper.Step>
</Stepper.Root>
<button type="button" onclick={() => (step += 1)}>Next</button>
<p>Active index: {step}</p>
```
