<script lang="ts">
	import { ThemeSwitch } from '@fractaldesign/fractalsvelte-ui/theme-switch';
	import type { ThemeMode } from '@fractaldesign/fractalsvelte-ui/theme-switch';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/theme-switch/api.md?raw';
	import comments from '../../../lib/components/theme-switch/comments.md?raw';
	import demos from '../../../lib/components/theme-switch/demos.md?raw';

	let documentMode = $state<ThemeMode>('system');
	let documentResolved = $state('light');
	let documentLog = $state<string[]>([]);

	let groupScope = $state<HTMLElement | null>(null);
	let groupMode = $state<ThemeMode>('dark');

	let compactScope = $state<HTMLElement | null>(null);
	let compactMode = $state<ThemeMode>('light');

	let storedMode = $state<ThemeMode>('system');
	let storedResolved = $state<ThemeMode | ''>('');
	let storedValue = $state('');

	const GROUP_ORDER: readonly ThemeMode[] = ['light', 'dark', 'system'];
	const COMPACT_ORDER: readonly ThemeMode[] = ['light', 'dark'];

	function logDocument(mode: ThemeMode, resolved: 'light' | 'dark') {
		documentResolved = resolved;
		storedValue = (() => {
			try {
				return localStorage.getItem('fractalsvelte-ui-mode') ?? '';
			} catch {
				return '';
			}
		})();
		documentLog = [`${mode} → ${resolved}`, ...documentLog].slice(0, 5);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Theme Switch</h1>
	<p class="page-desc text-secondary">
		Picks a theme from an ordered set, stamps the app's theme attribute, persists the choice and
		stays in sync across tabs.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="cycle-toggle"
		demos={demos}
		title="Cycle Toggle"
		description="One button walking light → dark → system and writing data-mode on the document root."
		align="top"
		logs={documentLog}
	>
		<div class="box gap-md wfull measure-lg">
			<ThemeSwitch.Root
				bind:mode={documentMode}
				order={GROUP_ORDER}
				storageKey="fractalsvelte-ui-mode"
				onModeChange={logDocument}
			>
				<div class="row wrap ycenter gap-md">
					<ThemeSwitch.Toggle />
					<ThemeSwitch.Toggle iconOnly={false} variant="secondary" step={-1} />
				</div>
				<div class="row wrap ycenter gap-sm text-sm text-secondary">
					<span>Chosen:</span>
					<span class="px-sm py-xs round text-xs weight-500 font-mono bg-panel border-subtle">
						{documentMode}
					</span>
					<span>Resolved:</span>
					<span class="px-sm py-xs round text-xs weight-500 font-mono bg-panel border-subtle">
						{documentResolved}
					</span>
				</div>
			</ThemeSwitch.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="mode-group"
		demos={demos}
		title="Mode Group"
		description="A radiogroup of the three modes: arrow keys move the selection, only the current option is a tab stop."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ThemeSwitch.Root bind:mode={groupMode} order={GROUP_ORDER} target={groupScope}>
				<ThemeSwitch.Group ariaLabel="Preview theme">
					<ThemeSwitch.Option value="light" />
					<ThemeSwitch.Option value="dark" />
					<ThemeSwitch.Option value="system" />
				</ThemeSwitch.Group>
				<div bind:this={groupScope} class="box gap-sm pad-md modern border bg-surface min0">
					<span class="text-sm text-primary">This panel is themed by the group above.</span>
					<span class="text-xs text-muted">Current mode: {groupMode}</span>
				</div>
			</ThemeSwitch.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="compact-set"
		demos={demos}
		title="Restricted Set"
		description="order={['light', 'dark']} drops the system rung and renders icon-only options vertically."
		align="top"
	>
		<div class="row wrap ytop gap-lg">
			<ThemeSwitch.Root bind:mode={compactMode} order={COMPACT_ORDER} target={compactScope}>
				<div class="row ycenter gap-md">
					<ThemeSwitch.Group orientation="vertical" ariaLabel="Compact theme">
						<ThemeSwitch.Option value="light" iconOnly />
						<ThemeSwitch.Option value="dark" iconOnly />
					</ThemeSwitch.Group>
					<ThemeSwitch.Toggle iconOnly={false} variant="outline" textSize="text-sm" />
				</div>
				<div bind:this={compactScope} class="pad-md modern border bg-surface wmin-sm">
					<span class="text-sm text-primary">Scoped preview · {compactMode}</span>
				</div>
			</ThemeSwitch.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="persist-sync"
		demos={demos}
		title="Persistence And Tabs"
		description="restore reads the stored key on mount; every other tab listening on the same key follows along."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ThemeSwitch.Root
				mode="system"
				order={GROUP_ORDER}
				restore
				storageKey="fractalsvelte-ui-mode"
				onModeChange={(mode: ThemeMode, resolved: 'light' | 'dark') => {
					storedResolved = mode;
					documentMode = mode;
					logDocument(mode, resolved);
				}}
			>
				<div class="row wrap ycenter gap-md">
					<ThemeSwitch.Group orientation="vertical" ariaLabel="Persisted theme">
						<ThemeSwitch.Option value="light" iconOnly={false} size="h-md" />
						<ThemeSwitch.Option value="dark" iconOnly={false} size="h-md" />
						<ThemeSwitch.Option value="system" iconOnly={false} size="h-md" />
					</ThemeSwitch.Group>
					<div class="box gap-sm">
						<ThemeSwitch.Toggle iconOnly={false} variant="themed" />
						<div class="text-xs text-muted">
							Writes localStorage key fractalsvelte-ui-mode and data-mode on the root element.
						</div>
					</div>
				</div>
			</ThemeSwitch.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>Stored value:</span>
				<span class="px-sm py-xs round text-xs weight-500 font-mono bg-panel border-subtle">
					{storedValue || 'not written yet'}
				</span>
				<span>Last tab event:</span>
				<span class="px-sm py-xs round text-xs weight-500 font-mono bg-panel border-subtle">
					{storedResolved || 'none'}
				</span>
			</div>
			<div class="text-xs text-muted">
				Open this page in a second tab: changing the theme here moves the switch state there through
				the storage event.
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
