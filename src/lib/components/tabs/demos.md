# Tabs demos

Every entry is one `PreviewStage` on `/components/tabs`, tagged `demo="<id>"`.

- `orientations` — horizontal and vertical tab lists shown side by side.

```svelte
<script>
	import { Tabs } from '@fractaldesign/fractalsvelte-ui/tabs';

	let value = $state('account');
</script>

<Tabs.Root bind:value orientation="horizontal">
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="account">Manage your profile.</Tabs.Content>
	<Tabs.Content value="billing">Download invoices.</Tabs.Content>
</Tabs.Root>

<Tabs.Root bind:value orientation="vertical">
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="account">Vertical list beside the panel.</Tabs.Content>
	<Tabs.Content value="billing">Manage payment cards.</Tabs.Content>
</Tabs.Root>
```

- `sizes-and-shapes` — trigger height steps and corner shapes side by side.

```svelte
<script>
	import { Tabs } from '@fractaldesign/fractalsvelte-ui/tabs';
</script>

<Tabs.Root value="h-md">
	<Tabs.List>
		<Tabs.Trigger value="h-sm" size="h-sm">h-sm</Tabs.Trigger>
		<Tabs.Trigger value="h-md" size="h-md">h-md</Tabs.Trigger>
		<Tabs.Trigger value="h-lg" size="h-lg">h-lg</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>

<Tabs.Root value="modern">
	<Tabs.List>
		<Tabs.Trigger value="modern" shape="modern">modern</Tabs.Trigger>
		<Tabs.Trigger value="round" shape="round">round</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>
```

- `activation-mode` — automatic focus activation compared with manual Enter or Space activation.

```svelte
<script>
	import { Tabs } from '@fractaldesign/fractalsvelte-ui/tabs';

	let value = $state('account');
</script>

<Tabs.Root bind:value activationMode="automatic">
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="account">Switches on arrow focus.</Tabs.Content>
	<Tabs.Content value="billing">Billing panel.</Tabs.Content>
</Tabs.Root>

<Tabs.Root bind:value activationMode="manual">
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="account">Waits for Enter or Space.</Tabs.Content>
	<Tabs.Content value="billing">Billing panel.</Tabs.Content>
</Tabs.Root>
```

- `disabled` — single disabled trigger alongside a disabled tab list.

```svelte
<script>
	import { Tabs } from '@fractaldesign/fractalsvelte-ui/tabs';
</script>

<Tabs.Root value="account">
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing" disabled>Billing</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>

<Tabs.Root value="account" disabled>
	<Tabs.List>
		<Tabs.Trigger value="account">Account</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>
```
