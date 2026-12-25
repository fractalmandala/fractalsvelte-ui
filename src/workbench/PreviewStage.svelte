<script lang="ts">
	import type { Snippet } from 'svelte';
	import { demo_snippets } from './demo-snippets.js';

	interface Props {
		demo: string;
		title: string;
		description?: string;
		align?: 'center' | 'top';
		stageHeight?: 'auto' | 'xs' | 'sm' | 'md';
		controls?: Snippet;
		children: Snippet;
		logs?: string[];
		demos?: string;
	}

	let {
		demo,
		title,
		description,
		align = 'center',
		stageHeight = 'auto',
		controls,
		children,
		logs,
		demos
	}: Props = $props();

	let snippet = $derived(demos ? demo_snippets(demos).get(demo) : undefined);

	let copied = $state(false);

	async function copy_code() {
		if (!snippet) return;
		try {
			await navigator.clipboard.writeText(snippet);
		} catch {
			return;
		}
		copied = true;
		setTimeout(() => (copied = false), 1600);
	}
</script>

<section class="elevated modern box overflow-hidden wfull min0" data-demo={demo}>
	<header class="box gap-sm pad-md bb-sub bg-surface ta-l min0">
		<h3 class="card-title text-primary">{title}</h3>
		{#if description}
			<p class="card-desc text-secondary">{description}</p>
		{/if}
	</header>

	{#if controls}
		<div class="row wrap ycenter gap-md pad-md bb-sub bg-panel ta-l min0">
			{@render controls()}
		</div>
	{/if}

	{#if stageHeight !== 'auto'}
		<div class="relative bg-surface min0">
			<div
				class={[
					stageHeight === 'xs'
						? 'width-xs'
						: stageHeight === 'sm'
							? 'width-sm'
							: 'width-md',
					'square pointer-none'
				]}
				aria-hidden="true"
			></div>
			<div class="cover box xcenter ytop pad-md scroll-y scroll-thin min0">
				<div class="wfull row xcenter ta-l min0">
					{@render children()}
				</div>
			</div>
		</div>
	{:else}
		<div class={['box xcenter bg-surface min0', align === 'top' ? 'ytop pad-lg' : 'ycenter pad-xl']}>
			<div class="wfull row xcenter ta-l min0">
				{@render children()}
			</div>
		</div>
	{/if}

	{#if snippet}
		<div class="box bt-sub bg-surface ta-l min0" data-usage="">
			<div class="row xbetween ycenter gap-xs pad-sm">
				<span class="text-xs font-mono text-muted">Usage</span>
				<button
					type="button"
					data-usage-copy=""
					class="row ycenter gap-xs px-sm py-xs round text-xs font-mono bg-panel border-subtle text-secondary"
					onclick={copy_code}
				>
					{copied ? 'Copied' : 'Copy'}
				</button>
			</div>
			<pre class="pad-sm scroll-x font-mono text-xs text-primary">{snippet}</pre>
		</div>
	{/if}

	{#if logs !== undefined}
		<div class="box gap-sm pad-sm bg-panel bt-sub scroll-y max-h-xs font-mono text-xs text-secondary ta-l">
			{#if logs.length === 0}
				<span class="text-muted">No events recorded yet.</span>
			{:else}
				{#each logs as entry, index (`${index}-${entry}`)}
					<div class="tabular-nums">{entry}</div>
				{/each}
			{/if}
		</div>
	{/if}
</section>
