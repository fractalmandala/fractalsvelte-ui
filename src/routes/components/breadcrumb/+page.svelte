<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luBookOpen,
		luCircle,
		luFolderOpen,
		luLayers,
		luSettings,
		luSlash,
		luStar
	} from '@fractaldesign/icons/lucide';
	import {
		BREADCRUMB_SEPARATOR_SPACINGS,
		Breadcrumb,
		type BreadcrumbSeparatorSpacing
	} from '@fractaldesign/fractalsvelte-ui/breadcrumb';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/breadcrumb/api.md?raw';
	import comments from '../../../lib/components/breadcrumb/comments.md?raw';
	import demos from '../../../lib/components/breadcrumb/demos.md?raw';

	type Crumb = { id: string; label: string; href: string };

	const SHORT_TRAIL: Crumb[] = [
		{ id: 'docs', label: 'Docs', href: '#docs' },
		{ id: 'guides', label: 'Guides', href: '#guides' },
		{ id: 'patterns', label: 'Patterns', href: '#patterns' },
		{ id: 'trails', label: 'Trails', href: '#trails' }
	];

	const DEEP_TRAIL: Crumb[] = [
		{ id: 'vault', label: 'Vault', href: '#vault' },
		{ id: 'projects', label: 'Projects', href: '#projects' },
		{ id: 'fractalsvelte-ui', label: 'fractalsvelte-ui', href: '#fractalsvelte-ui' },
		{ id: 'src', label: 'src', href: '#src' },
		{ id: 'lib', label: 'lib', href: '#lib' },
		{ id: 'components', label: 'components', href: '#components' },
		{ id: 'breadcrumb', label: 'breadcrumb', href: '#breadcrumb' },
		{ id: 'index', label: 'index.ts', href: '#index' }
	];

	const TEXT_STEPS = ['text-xs', 'text-md', 'text-lg'] as const;
	const DEEP_BUDGET = 4;

	let deepExpanded = $state(false);
	let ctrlExpanded = $state(false);
	let ctrlMaxItems = $state(4);
	let spacing = $state<BreadcrumbSeparatorSpacing>('mx-xs');
	let logs = $state<string[]>([]);
	let spacingLogs = $state<string[]>([]);
	let pressedKey = $state('no key yet');

	const shortCurrent = $derived(SHORT_TRAIL[SHORT_TRAIL.length - 1].label);
	const deepTotal = $derived(DEEP_TRAIL.length);
	const deepHidden = $derived(
		deepExpanded ? 0 : Math.max(deepTotal - DEEP_BUDGET, 0)
	);
	const ctrlShown = $derived(
		ctrlMaxItems > 1 && deepTotal > ctrlMaxItems && !ctrlExpanded ? ctrlMaxItems : deepTotal
	);

	function log(entry: string) {
		logs = [entry, ...logs].slice(0, 6);
	}

	function logSpacing(entry: string) {
		spacingLogs = [entry, ...spacingLogs].slice(0, 4);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Breadcrumb</h1>
	<p class="page-desc text-secondary">
		A labelled navigation landmark over an ordered list of crumbs: the tail resolves
		<code>aria-current</code> by itself, separators are decorative and hidden on the first crumb,
		and a long path collapses behind an ellipsis disclosure that keeps the root and the tail.
	</p>
</header>

<article class="page-content">
	{#snippet dotSeparator()}
		<Icon icon={luCircle} size={6} />
	{/snippet}

	{#snippet slashSeparator()}
		<Icon icon={luSlash} size={12} />
	{/snippet}

	{#snippet rootLeading()}
		<span class="row ycenter gap-xs text-muted">
			<Icon icon={luBookOpen} size={13} />
			<span class="text-xs weight-500">Path</span>
		</span>
	{/snippet}

	{#snippet crumbFolder()}
		<Icon icon={luFolderOpen} size={12} />
	{/snippet}

	{#snippet crumbSettings()}
		<Icon icon={luSettings} size={12} />
	{/snippet}

	{#snippet spacingControls()}
		<span class="text-xs text-secondary">separatorSpacing</span>
		{#each BREADCRUMB_SEPARATOR_SPACINGS as step (step)}
			<button
				type="button"
				aria-pressed={spacing === step}
				onclick={() => {
					spacing = step;
					logSpacing(`separatorSpacing → ${step}`);
				}}
				class={[
					'bare row ycenter xcenter px-sm py-xs mincurved border text-xs font-mono pointer focus-ring',
					spacing === step ? 'bg-theme text-inverse' : 'bg-panel text-secondary'
				]}>
				{step}
			</button>
		{/each}
	{/snippet}

	{#snippet collapseControls()}
		<button
			type="button"
			class="bare row ycenter gap-xs px-sm py-xs mincurved border text-xs text-secondary pointer focus-ring"
			onclick={() => {
				deepExpanded = false;
			}}>
			<Icon icon={luLayers} size={12} />
			Collapse again
		</button>
		<span class="text-xs text-muted">
			{deepExpanded ? 'expanded: every crumb is mounted and visible' : `collapsed: ${deepHidden} middle crumbs hidden`}
		</span>
	{/snippet}

	{#snippet budgetControls()}
		<span class="text-xs text-secondary">maxItems</span>
		{#each [0, 3, 4, 6] as budget (budget)}
			<button
				type="button"
				aria-pressed={ctrlMaxItems === budget}
				onclick={() => {
					ctrlMaxItems = budget;
					log(`maxItems → ${budget}`);
				}}
				class={[
					'bare row ycenter xcenter px-sm py-xs mincurved border text-xs tabular-nums pointer focus-ring',
					ctrlMaxItems === budget ? 'bg-theme text-inverse' : 'bg-panel text-secondary'
				]}>
				{budget === 0 ? 'off' : budget}
			</button>
		{/each}
		<button
			type="button"
			aria-pressed={ctrlExpanded}
			onclick={() => {
				ctrlExpanded = !ctrlExpanded;
				log(`expanded → ${ctrlExpanded}`);
			}}
			class={[
				'bare row ycenter gap-xs px-sm py-xs mincurved border text-xs pointer focus-ring',
				ctrlExpanded ? 'bg-success text-inverse' : 'bg-panel text-secondary'
			]}>
			expanded
		</button>
	{/snippet}

	<PreviewStage
		demo="basic"
		demos={demos}
		title="Plain Trail"
		description="Four anchors inside a labelled nav. Nothing is configured: the last crumb resolves aria-current on its own, every other crumb is a live link, and the chevron separator is skipped on the first one."
		align="top"
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<Breadcrumb.Root>
				{#each SHORT_TRAIL as crumb (crumb.id)}
					<Breadcrumb.Item value={crumb.id} label={crumb.label} href={crumb.href} />
				{/each}
			</Breadcrumb.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted font-mono">
				<span>aria-current on: {shortCurrent}</span>
				<span>crumbs: {SHORT_TRAIL.length}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="separators"
		demos={demos}
		title="Separators and Spacing"
		description="A trail-wide dot separator, one crumb overriding it with a slash, and the spacing step cycling through the closed BREADCRUMB_SEPARATOR_SPACINGS set. All three are aria-hidden decoration."
		align="top"
		controls={spacingControls}
		logs={spacingLogs}
	>
		<div class="box gap-lg wfull min0 measure-3xl">
			<Breadcrumb.Root separator={dotSeparator} separatorSpacing={spacing} ariaLabel="Docs trail">
				{#each SHORT_TRAIL as crumb (crumb.id)}
					<Breadcrumb.Item value={crumb.id} label={crumb.label} href={crumb.href} />
				{/each}
			</Breadcrumb.Root>
			<Breadcrumb.Root separator={dotSeparator} separatorSpacing={spacing} ariaLabel="Override trail">
				{#each SHORT_TRAIL as crumb, index (crumb.id)}
					<Breadcrumb.Item
						value={crumb.id}
						label={crumb.label}
						href={crumb.href}
						separator={index === 1 ? slashSeparator : undefined}
					/>
				{/each}
			</Breadcrumb.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="collapsing"
		demos={demos}
		title="Collapsed Middle"
		description="Eight crumbs against a budget of four: the root crumb and the tail survive, everything between them hides behind the ellipsis disclosure, which is the first child of the list."
		align="top"
		controls={collapseControls}
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<Breadcrumb.Root maxItems={DEEP_BUDGET} bind:expanded={deepExpanded}>
				{#each DEEP_TRAIL as crumb (crumb.id)}
					<Breadcrumb.Item value={crumb.id} label={crumb.label} href={crumb.href} />
				{/each}
			</Breadcrumb.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted font-mono">
				<span>total: {deepTotal}</span>
				<span>budget: {DEEP_BUDGET}</span>
				<span>hidden: {deepHidden}</span>
				<span>expanded: {deepExpanded}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Externally Controlled"
		description="The page owns bind:expanded and maxItems, so collapsing can be re-armed after the toggle fires. Both onExpandedChange and onKeydown land in the event log; the root forwards keys without claiming them."
		align="top"
		controls={budgetControls}
		logs={logs}
	>
		<div class="box gap-md wfull min0 measure-3xl">
			<Breadcrumb.Root
				maxItems={ctrlMaxItems}
				bind:expanded={ctrlExpanded}
				onExpandedChange={(next) => log(`onExpandedChange → ${next}`)}
				onKeydown={(event) => {
					pressedKey = event.key;
					log(`onKeydown → ${event.key}`);
				}}
			>
				{#each DEEP_TRAIL as crumb (crumb.id)}
					<Breadcrumb.Item value={crumb.id} label={crumb.label} href={crumb.href} />
				{/each}
			</Breadcrumb.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted font-mono">
				<span>visible: {ctrlShown}</span>
				<span>last key: {pressedKey}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Disabled, Truncated, Current"
		description="A disabled crumb keeps its place but loses pointer events, a truncated crumb ellipsizes once a width class caps it, per-crumb leading glyphs sit inside the face, and a current crumb can still be a real link."
		align="top"
	>
		<div class="box gap-lg wfull min0 measure-3xl">
			<Breadcrumb.Root ariaLabel="Archive trail">
				<Breadcrumb.Item value="vault" label="Vault" href="#vault" leading={crumbFolder} />
				<Breadcrumb.Item value="archive" label="Archive" href="#archive" disabled />
				<Breadcrumb.Item
					value="long"
					label="2026-12-24 wave seventy eight lane breadcrumb"
					href="#long"
					truncate
					class="width-sm"
				/>
				<Breadcrumb.Item value="setup" label="Setup" leading={crumbSettings} current />
			</Breadcrumb.Root>
			<Breadcrumb.Root ariaLabel="Settings path" textSize="text-xs">
				<Breadcrumb.Item value="app" label="App" href="#app" />
				<Breadcrumb.Item value="editor" label="Editor" href="#editor" />
				<Breadcrumb.Item value="keys" label="Keymap" href="#keys" current />
			</Breadcrumb.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="composition"
		demos={demos}
		title="Slots and Sizes"
		description="The root leading slot prefixes the list, children replaces a crumb face wholesale, and textSize on the nav scales the whole trail from one prop."
		align="top"
	>
		<div class="box gap-lg wfull min0 measure-3xl">
			<Breadcrumb.Root leading={rootLeading} ariaLabel="Composed trail">
				{#each SHORT_TRAIL as crumb (crumb.id)}
					<Breadcrumb.Item value={crumb.id} href={crumb.href}>
						{#if crumb.id === 'guides'}
							<span class="row ycenter gap-xs">
								<Icon icon={luStar} size={12} />
								<span>Guides</span>
							</span>
						{:else}
							{crumb.label}
						{/if}
					</Breadcrumb.Item>
				{/each}
			</Breadcrumb.Root>
			{#each TEXT_STEPS as step (step)}
				<div class="row wrap ycenter gap-md min0">
					<span class="text-xs font-mono text-muted wmin-md">{step}</span>
					<Breadcrumb.Root textSize={step} ariaLabel={`${step} trail`} class="grow min0">
						{#each SHORT_TRAIL as crumb, index (crumb.id)}
							{#if index < 3}
								<Breadcrumb.Item value={crumb.id} label={crumb.label} href={crumb.href} />
							{/if}
						{/each}
					</Breadcrumb.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
