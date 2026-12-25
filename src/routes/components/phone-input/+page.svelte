<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { PhoneInput, type PhoneInputDetails } from '@fractaldesign/fractalsvelte-ui/phone-input';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/phone-input/api.md?raw';
	import comments from '../../../lib/components/phone-input/comments.md?raw';
	import demos from '../../../lib/components/phone-input/demos.md?raw';

	let basic = $state('');
	let basicDetails = $state<PhoneInputDetails | null>(null);

	let scoped = $state('');
	let scopedCountry = $state('IN');

	let nat = $state('');
	let strict = $state('');

	let submitted = $state('');

	function onSubmit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.target as HTMLFormElement);
		submitted = String(data.get('phone') ?? '(nothing posted)');
	}
</script>

<header class="page-header">
	<h1 class="page-title">Phone Input</h1>
	<p class="page-desc text-secondary">
		E.164 phone field with an inline country combobox, digit-first formatting, and built-in length
		validation.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Type or paste; the readout mirrors the bound E.164 value and the parsed status."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<PhoneInput.Root
				bind:value={basic}
				label="Phone number"
				description="Pick a country or type + to search calling codes."
				onValueChange={(_, details) => (basicDetails = details)}
			/>
			{#if basicDetails}
				<p class="text-xs font-mono text-secondary">
					value="{basic || '—'}" · {basicDetails.name} · {basicDetails.status}
				</p>
			{/if}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="country-scoping"
		demos={demos}
		title="Country Scoping"
		description="countries restricts the picker pool; preferredCountries seeds the Suggested section."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<PhoneInput.Root
				bind:value={scoped}
				bind:country={scopedCountry}
				label="Work phone"
				countries={['IN', 'US', 'GB', 'DE', 'JP', 'AU']}
				preferredCountries={['IN', 'US']}
				defaultCountry="IN"
			/>
			<p class="text-xs font-mono text-secondary">selected country: {scopedCountry}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="validation"
		demos={demos}
		title="Validation"
		description="Built-in digit-length copy on blur, and an externally supplied error that overrides it."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<PhoneInput.Root
				bind:value={nat}
				label="Mobile (validated)"
				description="Blurs with an incomplete number show the country's digit rule."
				defaultCountry="IN"
			/>
			<PhoneInput.Root
				bind:value={strict}
				label="Landline (external rule)"
				validate={false}
				defaultCountry="GB"
				error={strict && !strict.startsWith('+44') ? 'UK numbers only here.' : undefined}
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="form-submit"
		demos={demos}
		title="Form Submit"
		description="The hidden name input posts E.164; the visible field keeps national formatting."
		align="top"
	>
		<form class="box gap-md wfull measure-md" onsubmit={onSubmit}>
			<PhoneInput.Root name="phone" label="Contact number" required defaultCountry="US" />
			<div class="row ycenter gap-md">
				<Button.Root type="submit">Save contact</Button.Root>
				{#if submitted}
					<p class="text-xs font-mono text-secondary">posted: {submitted}</p>
				{/if}
			</div>
		</form>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
