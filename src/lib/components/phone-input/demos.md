# Phone Input demos

Every entry is one `PreviewStage` on `/components/phone-input`, tagged `demo="<id>"`.

- `basic` — a single phone input with a bound readout of the E.164 value and the parsed status.

```svelte
<script lang="ts">
	import { PhoneInput, type PhoneInputDetails } from '@fractaldesign/fractalsvelte-ui/phone-input';

	let value = $state('');
	let details = $state<PhoneInputDetails | null>(null);
</script>

<PhoneInput.Root
	bind:value
	label="Phone number"
	description="Pick a country or type + to search calling codes."
	onValueChange={(_, parsed) => (details = parsed)}
/>
{#if details}
	<p>{value} · {details.name} · {details.status}</p>
{/if}
```

- `country-scoping` — `countries` restricts the picker pool and `preferredCountries` reorders the suggested section.

```svelte
<script>
	import { PhoneInput } from '@fractaldesign/fractalsvelte-ui/phone-input';

	let value = $state('');
	let country = $state('IN');
</script>

<PhoneInput.Root
	bind:value
	bind:country
	label="Work phone"
	countries={['IN', 'US', 'GB', 'DE', 'JP', 'AU']}
	preferredCountries={['IN', 'US']}
	defaultCountry="IN"
/>
```

- `validation` — built-in digit-length feedback on blur, plus an externally supplied `error` string.

```svelte
<script>
	import { PhoneInput } from '@fractaldesign/fractalsvelte-ui/phone-input';

	let mobile = $state('');
	let landline = $state('');
</script>

<PhoneInput.Root bind:value={mobile} label="Mobile (validated)" defaultCountry="IN" />
<PhoneInput.Root
	bind:value={landline}
	label="Landline (external rule)"
	validate={false}
	defaultCountry="GB"
	error={landline && !landline.startsWith('+44') ? 'UK numbers only here.' : undefined}
/>
```

- `form-submit` — a native `<form>` where the hidden `name` input posts E.164 while the visible field shows national formatting.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { PhoneInput } from '@fractaldesign/fractalsvelte-ui/phone-input';

	function onSubmit(event) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		console.log(String(data.get('phone') ?? '(nothing posted)'));
	}
</script>

<form class="box gap-md wfull measure-md" onsubmit={onSubmit}>
	<PhoneInput.Root name="phone" label="Contact number" required defaultCountry="US" />
	<Button.Root type="submit">Save contact</Button.Root>
</form>
```
