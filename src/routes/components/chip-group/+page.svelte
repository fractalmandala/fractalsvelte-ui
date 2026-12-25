<script lang="ts">
	import { ChipGroup } from '@fractaldesign/fractalsvelte-ui/chip-group';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/chip-group/api.md?raw';
	import comments from '../../../lib/components/chip-group/comments.md?raw';
	import demos from '../../../lib/components/chip-group/demos.md?raw';

	const TOPICS = ['svelte', 'rust', 'gpui', 'shaders', 'audio', 'typography', 'agents'];
	const LANGUAGES = ['english', 'punjabi', 'spanish'];
	const FRUITS = ['mango', 'fig', 'plum', 'lychee', 'guava', 'jamun', 'pomelo', 'kairi'];

	let topics = $state<string[]>(['svelte', 'audio']);
	let language = $state<string[]>(['english']);
	let fruits = $state<string[]>(['mango']);
	let compact = $state<string[]>(['themed']);
	let outline = $state<string[]>([]);
</script>

<header class="page-header">
	<h1 class="page-title">ChipGroup</h1>
	<p class="page-desc text-secondary">
		Toggleable tag chips on the `.tag` recipe and the global selected/variant type axes.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple"
		description="Press chips to add or remove them; the check marks selected chips."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<ChipGroup.Root bind:value={topics} label="Topics">
				{#each TOPICS as topic (topic)}
					<ChipGroup.Chip value={topic} label={topic} />
				{/each}
			</ChipGroup.Root>
			<div class="text-xs text-muted tabular-nums">{topics.join(' · ') || 'nothing selected'}</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="single"
		demos={demos}
		title="Single"
		description="Exclusive choice; pressing the active chip clears it."
		align="top"
	>
		<ChipGroup.Root bind:value={language} multiple={false} label="Language">
			{#each LANGUAGES as code (code)}
				<ChipGroup.Chip value={code} label={code} />
			{/each}
		</ChipGroup.Root>
	</PreviewStage>

	<PreviewStage
		demo="overflow"
		demos={demos}
		title="Overflow"
		description="Eight chips behind maxVisible 4; selected chips stay pinned when it folds."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<ChipGroup.Root bind:value={fruits} label="Fruits" maxVisible={4}>
				{#each FRUITS as fruit (fruit)}
					<ChipGroup.Chip value={fruit} label={fruit} />
				{/each}
			</ChipGroup.Root>
			<div class="text-xs text-muted tabular-nums">{fruits.join(' · ') || 'nothing selected'}</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="axes"
		demos={demos}
		title="Type axes"
		description="variant, size and shape ride the global data axes inherited from the root."
		align="top"
	>
		<div class="box gap-lg wfull min0">
			<ChipGroup.Root bind:value={compact} label="Styled group" variant="themed" size="h-md" shape="round">
				<ChipGroup.Chip value="themed" />
				<ChipGroup.Chip value="round" />
				<ChipGroup.Chip value="ghost" disabled label="disabled chip" />
			</ChipGroup.Root>
			<ChipGroup.Root bind:value={outline} label="Outline group" variant="outline" gap="gap-xs" textSize="text-xs">
				<ChipGroup.Chip value="outline" />
				<ChipGroup.Chip value="xs" />
			</ChipGroup.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
