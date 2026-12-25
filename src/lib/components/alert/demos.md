# Alert Demos

- `tones` — Alerts across all five semantic tones.

```svelte
<script>
	import { Alert } from '@fractaldesign/fractalsvelte-ui/alert';
</script>

<Alert.Root tone="neutral">
	<Alert.Title>neutral</Alert.Title>
	<Alert.Description>This callout communicates a neutral state.</Alert.Description>
</Alert.Root>
<Alert.Root tone="info">
	<Alert.Title>info</Alert.Title>
	<Alert.Description>This callout communicates an info state.</Alert.Description>
</Alert.Root>
<Alert.Root tone="success" surface="elevated">
	<Alert.Title>success</Alert.Title>
	<Alert.Description>This callout communicates a success state.</Alert.Description>
</Alert.Root>
<Alert.Root tone="warning">
	<Alert.Title>warning</Alert.Title>
	<Alert.Description>This callout communicates a warning state.</Alert.Description>
</Alert.Root>
<Alert.Root tone="danger">
	<Alert.Title>danger</Alert.Title>
	<Alert.Description>This callout communicates a danger state.</Alert.Description>
</Alert.Root>
```
