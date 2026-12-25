# ThemeSwitch demos

Every entry is one `PreviewStage` on `/components/theme-switch`, tagged `demo="<id>"`.

- `cycle-toggle` — single button cycling light → dark → system with a live resolved-mode readout.

```svelte
<script lang="ts">
	import { ThemeSwitch, type ThemeMode } from '@fractaldesign/fractalsvelte-ui/theme-switch';

	let mode = $state<ThemeMode>('system');
</script>

<ThemeSwitch.Root bind:mode={mode} storageKey="fractalsvelte-ui-mode">
	<ThemeSwitch.Toggle />
	<ThemeSwitch.Toggle iconOnly={false} variant="secondary" step={-1} />
	<span>Chosen: {mode}</span>
</ThemeSwitch.Root>
```

- `mode-group` — `ThemeSwitch.Group` radiogroup of the three ordered options with arrow-key roving.

```svelte
<script lang="ts">
	import { ThemeSwitch, type ThemeMode } from '@fractaldesign/fractalsvelte-ui/theme-switch';

	let mode = $state<ThemeMode>('dark');
</script>

<ThemeSwitch.Root bind:mode={mode}>
	<ThemeSwitch.Group ariaLabel="Preview theme">
		<ThemeSwitch.Option value="light" />
		<ThemeSwitch.Option value="dark" />
		<ThemeSwitch.Option value="system" />
	</ThemeSwitch.Group>
</ThemeSwitch.Root>
```

- `compact-set` — restricted `['light', 'dark']` order, icon-only options and a vertical group.

```svelte
<script lang="ts">
	import { ThemeSwitch, type ThemeMode } from '@fractaldesign/fractalsvelte-ui/theme-switch';

	let mode = $state<ThemeMode>('light');
</script>

<ThemeSwitch.Root bind:mode={mode} order={['light', 'dark']}>
	<ThemeSwitch.Group orientation="vertical" ariaLabel="Compact theme">
		<ThemeSwitch.Option value="light" iconOnly />
		<ThemeSwitch.Option value="dark" iconOnly />
	</ThemeSwitch.Group>
	<ThemeSwitch.Toggle iconOnly={false} variant="outline" />
</ThemeSwitch.Root>
```

- `persist-sync` — `restore`, `persist` and `onModeChange` against the real `localStorage` key, plus the cross-tab sync contract.

```svelte
<script lang="ts">
	import { ThemeSwitch, type ThemeMode } from '@fractaldesign/fractalsvelte-ui/theme-switch';

	let lastMode = $state('');
</script>

<ThemeSwitch.Root
	mode="system"
	restore
	persist
	sync
	storageKey="fractalsvelte-ui-mode"
	onModeChange={(mode: ThemeMode) => (lastMode = mode)}
>
	<ThemeSwitch.Group ariaLabel="Persisted theme">
		<ThemeSwitch.Option value="light" />
		<ThemeSwitch.Option value="dark" />
		<ThemeSwitch.Option value="system" />
	</ThemeSwitch.Group>
	<ThemeSwitch.Toggle iconOnly={false} variant="themed" />
	<span>Last change: {lastMode}</span>
</ThemeSwitch.Root>
```
