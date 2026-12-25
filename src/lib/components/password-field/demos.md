# Password Field demos

Every entry is one `PreviewStage` on `/components/password-field`, tagged `demo="<id>"`.

- `reveal` — a single password field whose eye button flips the input type; the announcement line mirrors the reveal state.

```svelte
<script>
	import { PasswordField } from '@fractaldesign/fractalsvelte-ui/password-field';

	let secret = $state('fractal-styling');
	let revealed = $state(false);
</script>

<PasswordField.Root bind:value={secret} bind:visible={revealed} />
<p>{revealed ? 'Visible' : 'Masked'}</p>
```

- `composed` — Label plus PasswordField inside a Field.Root, pairing a current and a new password with the right autocomplete hints.

```svelte
<script>
	import { Field } from '@fractaldesign/fractalsvelte-ui/field';
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { PasswordField } from '@fractaldesign/fractalsvelte-ui/password-field';

	let next = $state('new-passphrase');
</script>

<Field.Root>
	<Label.Root>Current password</Label.Root>
	<PasswordField.Root value="old-passphrase" />
</Field.Root>
<Field.Root>
	<Label.Root>New password</Label.Root>
	<PasswordField.Root bind:value={next} autocomplete="new-password" invalid={next.length < 12} />
</Field.Root>
```

- `bound-visibility` — `bind:visible` driving a global "show passwords" switch, with `showToggle={false}` on the fields.

```svelte
<script>
	import { PasswordField } from '@fractaldesign/fractalsvelte-ui/password-field';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';

	let revealAll = $state(false);
	let current = $state('old-passphrase');
	let next = $state('new-passphrase');
</script>

<Switch.Root bind:checked={revealAll} />
<PasswordField.Root bind:value={current} bind:visible={revealAll} showToggle={false} />
<PasswordField.Root bind:value={next} bind:visible={revealAll} showToggle={false} />
```

- `sizes-states` — field height rungs, corner shapes, and the disabled, readonly, and invalid treatments.

```svelte
<script>
	import { PasswordField } from '@fractaldesign/fractalsvelte-ui/password-field';
</script>

<PasswordField.Root value="sample-pass" size="h-md" />
<PasswordField.Root value="sample-pass" size="h-xl" shape="curved" />
<PasswordField.Root value="locked-out" disabled />
<PasswordField.Root value="read-only-value" readonly />
<PasswordField.Root value="expired-token" invalid />
```
