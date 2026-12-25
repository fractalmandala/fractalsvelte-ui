<script lang="ts">
	import { Field } from '@fractaldesign/fractalsvelte-ui/field';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { PasswordField } from '@fractaldesign/fractalsvelte-ui/password-field';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/password-field/api.md?raw';
	import comments from '../../../lib/components/password-field/comments.md?raw';
	import demos from '../../../lib/components/password-field/demos.md?raw';
	import { CONTROL_SHAPES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';

	const DEMO_SIZES: readonly Size[] = ['h-md', 'h-lg', 'h-xl'];

	let secret = $state('fractal-styling');
	let revealed = $state(false);
	let current = $state('old-passphrase');
	let next = $state('new-passphrase');
	let revealAll = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Password Field</h1>
	<p class="page-desc text-secondary">
		Password input with an accessible in-field reveal toggle, built on the Input family frame.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="reveal"
		demos={demos}
		title="Reveal Toggle"
		description="The eye button flips the real input type; aria-pressed and the label track the state."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<PasswordField.Root bind:value={secret} bind:visible={revealed} />
			<p class="text-xs font-mono text-secondary">
				{revealed ? 'Visible' : 'Masked'} · length {secret.length}
			</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="composed"
		demos={demos}
		title="Composed Change Password"
		description="Field.Root with labels and hints; autocomplete hints differ for current versus new passwords."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Field.Root>
				<Label.Root for="pw-current">Current password</Label.Root>
				<PasswordField.Root id="pw-current" bind:value={current} />
				<Field.Description>Required to confirm the change.</Field.Description>
			</Field.Root>
			<Field.Root>
				<Label.Root for="pw-next">New password</Label.Root>
				<PasswordField.Root
					id="pw-next"
					bind:value={next}
					autocomplete="new-password"
					invalid={next.length < 12}
				/>
				{#if next.length < 12}
					<Field.Error>At least 12 characters.</Field.Error>
				{:else}
					<Field.Description>Strong enough.</Field.Description>
				{/if}
			</Field.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="bound-visibility"
		demos={demos}
		title="Global Reveal"
		description="bind:visible wired to one Switch; the fields hide their own toggles with showToggle={false}."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<div class="row ycenter gap-sm">
				<Switch.Root id="pw-reveal-all" bind:checked={revealAll} />
				<Label.Root for="pw-reveal-all" textSize="text-md">Show all passwords</Label.Root>
			</div>
			<PasswordField.Root bind:value={current} bind:visible={revealAll} showToggle={false} />
			<PasswordField.Root bind:value={next} bind:visible={revealAll} showToggle={false} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-states"
		demos={demos}
		title="Sizes & States"
		description="Height rungs, corner shapes, and the disabled, readonly, and invalid treatments."
		align="top"
	>
		<div class="box gap-lg wfull measure-md">
			<div class="row wrap ycenter gap-md">
				{#each DEMO_SIZES as size (size)}
					<PasswordField.Root {size} value="sample-pass" />
				{/each}
			</div>
			<div class="row wrap ycenter gap-md">
				{#each CONTROL_SHAPES as shape (shape)}
					<PasswordField.Root {shape} size="h-md" value="sample-pass" />
				{/each}
			</div>
			<div class="box gap-sm wfull">
				<PasswordField.Root value="locked-out" disabled />
				<PasswordField.Root value="read-only-value" readonly />
				<PasswordField.Root value="expired-token" invalid />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
