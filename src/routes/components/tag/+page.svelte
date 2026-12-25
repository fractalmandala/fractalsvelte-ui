<script lang="ts">
	import type { IconData } from '@fractaldesign/icons';
	import {
		luAtom,
		luBug,
		luBraces,
		luCpu,
		luDatabase,
		luRocket,
		luSparkles
	} from '@fractaldesign/icons/lucide';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import { Tag, type TagTone } from '@fractaldesign/fractalsvelte-ui/tag';
	import api from '../../../lib/components/tag/api.md?raw';
	import comments from '../../../lib/components/tag/comments.md?raw';
	import demos from '../../../lib/components/tag/demos.md?raw';

	interface StackEntry {
		value: string;
		tone: TagTone;
		icon: IconData;
	}

	const STACK: StackEntry[] = [
		{ value: 'svelte', tone: 'info', icon: luRocket },
		{ value: 'rust', tone: 'warning', icon: luBraces },
		{ value: 'gpui', tone: 'success', icon: luCpu },
		{ value: 'sqlite', tone: 'neutral', icon: luDatabase },
		{ value: 'wgpu', tone: 'danger', icon: luAtom }
	];

	const SIGNALS = ['svelte', 'rust', 'gpui', 'sqlite', 'bun'];

	let files = $state(['gate.ts', 'fold.ts', 'registry.mjs']);
	let picked = $state<string[]>(['svelte', 'sqlite']);

	function removeFile(name: string) {
		files = files.filter((file) => file !== name);
	}

	function toggleSignal(name: string, next: boolean) {
		picked = next ? [...picked, name] : picked.filter((item) => item !== name);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Tag</h1>
	<p class="page-desc text-secondary">
		Display chips on the `.tag` recipe: attribute-driven tone, size and shape axes, an optional
		remove control, and an `aria-pressed` selectable label.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tone & Variant Axes"
		description="Every chip inherits data-tone, data-size, data-shape and data-text-size from the row; no chip carries a colour class of its own."
		align="top"
	>
		<div class="box gap-md wfull min0">
			<Tag.Root label="Stack" gap="gap-sm">
				{#each STACK as entry (entry.value)}
					<Tag.Item value={entry.value} tone={entry.tone} icon={entry.icon} />
				{/each}
				<Tag.Item value="plain" label="no tone" variant="outline" />
				<Tag.Item value="locked" label="locked" tone="danger" disabled />
			</Tag.Root>
			<Tag.Root label="Variant fallback" variant="themed" size="h-md" shape="curved" gap="gap-sm">
				<Tag.Item value="themed" label="themed h-md curved" />
				<Tag.Item value="ghost" label="ghost override" variant="ghost" />
			</Tag.Root>
			<p class="text-xs text-muted">
				Tone ladder: info · success · warning · danger · neutral, then the variant fallback.
			</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="removable"
		demos={demos}
		title="Removable"
		description="The .tag-remove button calls onRemove with the chip value; the row is driven by a state array."
		align="top"
	>
		<div class="box gap-md wfull min0">
			<Tag.Root label="Build files" gap="gap-sm">
				{#each files as file (file)}
					<Tag.Item value={file} removable removeLabel={`Drop ${file}`} onRemove={removeFile} />
				{:else}
					<span class="text-xs text-muted">Nothing left to drop.</span>
				{/each}
			</Tag.Root>
			<div class="row wrap ycenter gap-md min0">
				<span class="text-xs text-muted tabular-nums">{files.length} tags in the row</span>
				<button
					type="button"
					class="tag row ycenter pointer focus-ring press weight-500 shrink-0 mincurved"
					onclick={() => (files = [...files, `module-${files.length + 1}.ts`])}>
					Add one back
				</button>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="selectable"
		demos={demos}
		title="Selectable & Slots"
		description="selectable wraps the label in a real button carrying aria-pressed and data-selected; leading and trailing add an icon and meta text."
		align="top"
	>
		<div class="box gap-md wfull min0">
			<Tag.Root label="Signals" gap="gap-sm">
				{#each SIGNALS as signal, index (signal)}
					<Tag.Item
						value={signal}
						selectable
						selected={picked.includes(signal)}
						onSelectedChange={(next) => toggleSignal(signal, next)}
					>
						{#snippet trailing()}
							<span class="text-xs tabular-nums">#{index + 1}</span>
						{/snippet}
					</Tag.Item>
				{/each}
			</Tag.Root>
			<Tag.Root label="Rungs" gap="gap-sm" textSize="text-xs">
				<Tag.Item value="xs" label="h-xs round" size="h-xs" shape="round" icon={luSparkles} />
				<Tag.Item value="sm" label="h-sm mincurved" size="h-sm" />
				<Tag.Item value="lg" label="h-lg modern" size="h-lg" shape="modern" icon={luBug} />
			</Tag.Root>
			<p class="text-xs font-mono text-secondary">selected: {picked.join(' · ') || 'none'}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grouped"
		demos={demos}
		title="Groups"
		description="Tag.Group names its region through its own visible heading; one row is heading-less, one is disabled, one runs horizontally."
		align="top"
	>
		<div class="row wrap xleft ytop gap-lg wfull min0">
			<Tag.Group label="Runtime" count={3}>
				<Tag.Root gap="gap-sm" size="h-sm">
					<Tag.Item value="bun" icon={luRocket} />
					<Tag.Item value="node" />
					<Tag.Item value="deno" tone="warning" />
				</Tag.Root>
			</Tag.Group>

			<Tag.Group label="Locked queue" heading={false}>
				<Tag.Root gap="gap-sm" disabled>
					<Tag.Item value="paused" removable />
					<Tag.Item value="queued" />
				</Tag.Root>
			</Tag.Group>

			<Tag.Group label="Side by side" orientation="horizontal" gap="gap-sm">
				<Tag.Root gap="gap-xs">
					<Tag.Item value="alpha" />
					<Tag.Item value="beta" tone="info" />
				</Tag.Root>
			</Tag.Group>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
