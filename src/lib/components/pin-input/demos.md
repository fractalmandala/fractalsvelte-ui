# Pin Input demos

Every entry is one `PreviewStage` on `/components/pin-input`, tagged `demo="<id>"`.

- `otp-verification` — default 6-digit numeric verification code input triggering `onComplete` status feedback.

```svelte
<script>
	import { PinInput } from '@fractaldesign/fractalsvelte-ui/pin-input';

	let otp = $state('');
	let completed = $state('');
</script>

<PinInput.Root bind:value={otp} maxlength={6} onComplete={(code) => (completed = code)} aria-label="Verification code" />
<p>{otp.length === 6 ? `Verified: ${completed}` : `Waiting for digits (${otp.length}/6)`}</p>
```

- `sizes-and-shapes` — control height steps (`h-md`, `h-lg`, `h-xl`) and corner shapes (`rect` to `round`).

```svelte
<script>
	import { PinInput } from '@fractaldesign/fractalsvelte-ui/pin-input';
</script>

<PinInput.Root size="h-md" maxlength={4} value="48" />
<PinInput.Root size="h-lg" maxlength={4} value="48" />
<PinInput.Root size="h-xl" maxlength={4} value="48" />
<PinInput.Root shape="rect" maxlength={4} value="7" />
<PinInput.Root shape="modern" maxlength={4} value="7" />
<PinInput.Root shape="round" maxlength={4} value="7" />
```

- `alphanumeric` — uppercase-transformed 4-character alphanumeric code with `pasteTransformer`.

```svelte
<script>
	import { PinInput } from '@fractaldesign/fractalsvelte-ui/pin-input';

	let code = $state('');

	function sanitizeAlpha(raw) {
		return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
	}
</script>

<PinInput.Root
	bind:value={code}
	maxlength={4}
	inputmode="text"
	pasteTransformer={sanitizeAlpha}
	onValueChange={(next) => (code = sanitizeAlpha(next))}
	aria-label="Invite code"
/>
<p>{code || 'empty'}</p>
```

- `disabled` — enabled PIN input contrasted with a locked disabled PIN input.

```svelte
<script>
	import { PinInput } from '@fractaldesign/fractalsvelte-ui/pin-input';
</script>

<PinInput.Root maxlength={4} value="12" />
<PinInput.Root maxlength={4} value="4209" disabled />
```
