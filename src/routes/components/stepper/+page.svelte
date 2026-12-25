<script lang="ts">
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
	import { Stepper } from '@fractaldesign/fractalsvelte-ui/stepper';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/stepper/api.md?raw';
	import comments from '../../../lib/components/stepper/comments.md?raw';
	import demos from '../../../lib/components/stepper/demos.md?raw';

	let wizard = $state(0);
	let wizardLog = $state<string[]>([]);
	let street = $state('');
	let city = $state('');

	const wizardSteps = ['Cart', 'Shipping', 'Payment', 'Review'];

	function move(target: number) {
		const next = Math.min(Math.max(target, 0), wizardSteps.length - 1);
		wizard = next;
		wizardLog = [...wizardLog, `Step ${next + 1} of ${wizardSteps.length}: ${wizardSteps[next]}`];
	}

	let vertical = $state(1);

	let linear = $state(0);
	let linearLog = $state<string[]>([]);

	function moveLinear(target: number) {
		const next = Math.min(Math.max(target, 0), 3);
		linear = next;
		linearLog = [...linearLog, `value written: ${next}`];
	}

	let external = $state(1);
	let externalLog = $state<string[]>([]);

	function jumpTo(target: number) {
		external = Math.min(Math.max(target, 0), 3);
		externalLog = [...externalLog, `controlled jump to ${external}`];
	}

	function record(value: number) {
		externalLog = [...externalLog, `onValueChange fired with ${value}`];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Stepper</h1>
	<p class="page-desc text-secondary">
		Wizard progress with a roving tab stop: an ordered list of steps, their triggers, indicator beads
		and mounted content panels.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="wizard"
		demos={demos}
		title="Checkout Wizard"
		description="Four bound steps with content panels and real Back / Continue buttons."
		align="top"
		logs={wizardLog}
	>
		<Stepper.Root bind:value={wizard} label="Checkout" textSize="text-sm">
			<Stepper.Step label="Cart">
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">Two records and a theme pack.</p>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-muted weight-500"
							onclick={() => move(1)}
						>
							Continue
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Shipping">
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<div class="row wrap gap-sm wfull">
						<span class="box gap-xs grow wmin-sm">
							<span class="text-xs tt-u weight-500 text-muted">Street</span>
							<Input.Root bind:value={street} placeholder="12 Rueland" size="h-md" />
						</span>
						<span class="box gap-xs grow wmin-sm">
							<span class="text-xs tt-u weight-500 text-muted">City</span>
							<Input.Root bind:value={city} placeholder="Dublin" size="h-md" />
						</span>
					</div>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-muted weight-500"
							onclick={() => move(0)}
						>
							Back
						</button>
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-primary weight-500"
							onclick={() => move(2)}
						>
							Continue
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Payment">
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">Card ending 4242, charged on delivery.</p>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-muted weight-500"
							onclick={() => move(1)}
						>
							Back
						</button>
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-primary weight-500"
							onclick={() => move(3)}
						>
							Continue
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Review">
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">
						Shipping to <span class="weight-500 text-primary">{street || '—'}</span>,
						<span class="weight-500 text-primary">{city || '—'}</span>. The address survives navigation
						because inactive panels stay mounted.
					</p>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-muted weight-500"
							onclick={() => move(2)}
						>
							Back
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
		</Stepper.Root>
	</PreviewStage>

	<PreviewStage
		demo="vertical"
		demos={demos}
		title="Vertical"
		description="Stacked steps with the connector rail above each trigger, per-step ink and a hand-placed lettered bead."
		align="top"
	>
		<Stepper.Root
			orientation="vertical"
			bind:value={vertical}
			label="Onboarding"
			textSize="text-sm"
		>
			<Stepper.Step label="Account" completed>
				<Stepper.Trigger indicator={false}>
					<Stepper.Indicator text="A" check={false} />
					<span class="min0">Account</span>
				</Stepper.Trigger>
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">Verified on the first pass.</p>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Workspace">
				<Stepper.Trigger indicator={false}>
					<Stepper.Indicator text="W" shape="curved" />
					<span class="min0">Workspace</span>
				</Stepper.Trigger>
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">
						The current step, so its panel is visible and every other panel is hidden but mounted.
					</p>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-muted weight-500"
							onclick={() => (vertical = 2)}
						>
							Next
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Invites">
				<Stepper.Trigger indicator={false}>
					<Stepper.Indicator text="I" size="h-xs" textSize="text-xs" />
					<span class="min0">Invites</span>
				</Stepper.Trigger>
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">Two seats left in the plan.</p>
				</Stepper.Content>
			</Stepper.Step>
		</Stepper.Root>
	</PreviewStage>

	<PreviewStage
		demo="linear"
		demos={demos}
		title="Linear Gating"
		description="linear blocks jumps past the next step, a disabled step is skipped by the arrows, and one step reports an error."
		align="top"
		logs={linearLog}
	>
		<Stepper.Root bind:value={linear} linear label="Verification" textSize="text-sm">
			<Stepper.Step label="Identity" completed>
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-secondary">Government ID accepted.</p>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Documents" error>
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-danger">Proof of address was unreadable. Re-upload it.</p>
					<div class="row wrap ycenter gap-sm">
						<button
							type="button"
							class="bare focus-ring pointer text-sm text-primary weight-500"
							onclick={() => moveLinear(2)}
						>
							Try again
						</button>
					</div>
				</Stepper.Content>
			</Stepper.Step>
			<Stepper.Step label="Phone" disabled>
				<Stepper.Trigger />
			</Stepper.Step>
			<Stepper.Step label="Review">
				<Stepper.Trigger />
				<Stepper.Content gap="gap-sm">
					<p class="text-sm text-muted">
						Reached by arrow keys only after Documents clears; the disabled Phone step never becomes
						the bound value.
					</p>
				</Stepper.Content>
			</Stepper.Step>
		</Stepper.Root>
	</PreviewStage>

	{#snippet controls()}
		<div class="row wrap ycenter gap-xs">
			<button
				type="button"
				class="bare focus-ring pointer text-xs weight-500 text-secondary"
				onclick={() => jumpTo(0)}
			>
				First
			</button>
			<button
				type="button"
				class="bare focus-ring pointer text-xs weight-500 text-secondary"
				onclick={() => jumpTo(external - 1)}
			>
				Back
			</button>
			<button
				type="button"
				class="bare focus-ring pointer text-xs weight-500 text-primary"
				onclick={() => jumpTo(external + 1)}
			>
				Continue
			</button>
			<button
				type="button"
				class="bare focus-ring pointer text-xs weight-500 text-secondary"
				onclick={() => jumpTo(3)}
			>
				Last
			</button>
		</div>
	{/snippet}

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Controlled Index"
		description="Externally bound value with jump buttons, a dense horizontal rail without connectors, and a live status readout."
		align="top"
		logs={externalLog}
		{controls}
	>
		<Stepper.Root
			bind:value={external}
			onValueChange={record}
			dense
			connectors={false}
			label="Deploy target"
			orientation="horizontal"
		>
			<Stepper.Step label="Preview">
				<Stepper.Trigger textSize="text-xs" />
			</Stepper.Step>
			<Stepper.Step label="Staging">
				<Stepper.Trigger textSize="text-xs" />
			</Stepper.Step>
			<Stepper.Step label="Canary">
				<Stepper.Trigger textColor="text-warning" textSize="text-xs" />
			</Stepper.Step>
			<Stepper.Step label="Production">
				<Stepper.Trigger textSize="text-xs" />
			</Stepper.Step>
		</Stepper.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
