<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { EmptyState } from '@fractaldesign/fractalsvelte-ui/empty-state';
	import { Icon } from '@fractaldesign/icons';
	import { luCloudOff, luSearch } from '@fractaldesign/icons/lucide';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/empty-state/api.md?raw';
	import comments from '../../../lib/components/empty-state/comments.md?raw';
	import demos from '../../../lib/components/empty-state/demos.md?raw';

	const catalogue = ['Asteroid', 'Basalt', 'Cinder', 'Drift', 'Ember'];

	let query = $state('');
	let activity = $state<string[]>([]);

	const matches = $derived(catalogue.filter((name) => name.toLowerCase().includes(query.toLowerCase())));

	function note(entry: string) {
		activity = [...activity, entry];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Empty-state</h1>
	<p class="page-desc text-secondary">
		The nothing-to-show block: media, title, description and suggested actions, stacked or inline.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="classic"
		demos={demos}
		title="Classic"
		description="Default centred stacked state with framed media, one heading and one action."
	>
		<EmptyState.Root label="No archives" surface="outlined">
			<EmptyState.Media />
			<EmptyState.Title text="No archives yet" />
			<EmptyState.Description text="Nothing has been saved to this workspace. Import a folder or create the first archive." />
			<EmptyState.Action>
				<Button.Root size="h-md" onclick={() => note('Create archive')}>Create archive</Button.Root>
				<Button.Root variant="ghost" size="h-md" onclick={() => note('Browse docs')}>
					Browse docs
				</Button.Root>
			</EmptyState.Action>
		</EmptyState.Root>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="sm, md and lg side by side: the pad, gap, media and type ladders move together."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-md wfull">
			<EmptyState.Root size="sm" surface="outlined" gap="gap-xs" pad="pad-sm" class="grow min0">
				<EmptyState.Media />
				<EmptyState.Title text="Small" />
				<EmptyState.Description text="Compact panels and dense lists." />
				<EmptyState.Action gap="gap-xs">
					<Button.Root size="h-sm" onclick={() => note('small')}>Act</Button.Root>
				</EmptyState.Action>
			</EmptyState.Root>
			<EmptyState.Root size="md" surface="elevated" class="grow min0">
				<EmptyState.Media />
				<EmptyState.Title text="Medium" />
				<EmptyState.Description text="The default rung of every ladder." />
				<EmptyState.Action>
					<Button.Root size="h-md" onclick={() => note('medium')}>Act</Button.Root>
				</EmptyState.Action>
			</EmptyState.Root>
			<EmptyState.Root size="lg" surface="paneled" shape="curved" measure="measure-sm" class="grow min0">
				<EmptyState.Media shape="round" iconSize={28} />
				<EmptyState.Title level={2} text="Large" weight="weight-700" />
				<EmptyState.Description text="Hero-sized panels on a landing surface." />
				<EmptyState.Action gap="gap-md">
					<Button.Root size="h-lg" onclick={() => note('large')}>Act</Button.Root>
					<Button.Root variant="outline" size="h-lg" onclick={() => note('large secondary')}>
						Later
					</Button.Root>
				</EmptyState.Action>
			</EmptyState.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="inline"
		demos={demos}
		title="Inline"
		description="Horizontal orientation: the copy grows and the action is pushed to the trailing edge."
		align="top"
	>
		<EmptyState.Root
			orientation="horizontal"
			surface="outlined"
			shape="mincurved"
			label="Offline"
			class="wrap"
		>
			<EmptyState.Media icon={luCloudOff} frame={false} iconSize={20} />
			<EmptyState.Title text="Offline" level={4} size="text-bs" />
			<EmptyState.Description text="The remote vault is unreachable; cached notes are still editable." />
			<EmptyState.Action gap="gap-xs">
				<Button.Root variant="secondary" size="h-sm" onclick={() => note('Retry sync')}>
					Retry
				</Button.Root>
				<Button.Root variant="ghost" size="h-sm" onclick={() => note('Dismissed offline')}>
					Dismiss
				</Button.Root>
			</EmptyState.Action>
		</EmptyState.Root>

		<EmptyState.Root orientation="horizontal" surface="vacant" size="sm" label="No comments">
			<EmptyState.Title text="No comments on this revision" level={4} size="text-sm" />
			<EmptyState.Description text="Be the first to leave a note." color="text-muted" />
			<EmptyState.Action>
				<Button.Root variant="outline" size="h-xs" onclick={() => note('Write comment')}>
					Write one
				</Button.Root>
			</EmptyState.Action>
		</EmptyState.Root>
	</PreviewStage>

	<PreviewStage
		demo="search"
		demos={demos}
		title="Filtered List"
		description="Custom Media children, an unframed glyph and a live region so the state is announced as the filter empties the list."
		align="top"
		logs={activity}
	>
		<div class="box gap-md wfull measure-md">
			<label class="row ycenter gap-xs text-xs tt-u weight-500 text-muted">
				Filter
				<input
					class="grow min0 wfull bg-input border-subtle pad-xs text-sm focus-ring"
					type="search"
					bind:value={query}
					placeholder="Search the catalogue"
					onfocus={() => note('Filter focused')}
				/>
			</label>

			{#if matches.length > 0}
				<ul class="box gap-xs wfull">
					{#each matches as name (name)}
						<li class="row ycenter gap-xs text-sm text-secondary">
							<span class="h-xs round bg-theme shrink-0" aria-hidden="true"></span>
							{name}
						</li>
					{/each}
				</ul>
			{:else}
				<EmptyState.Root live size="sm" surface="outlined" measure="measure-sm">
					<EmptyState.Media>
						<span class="row xcenter ycenter h-2xl square round bg-panel border-subtle text-secondary">
							<Icon icon={luSearch} size={22} />
						</span>
					</EmptyState.Media>
					<EmptyState.Title text="No match for {query || 'that'}" size="text-bs" />
					<EmptyState.Description
						text="Nothing in this workspace carries that string. Try a shorter fragment."
					/>
					<EmptyState.Action gap="gap-xs">
						<Button.Root variant="ghost" size="h-sm" onclick={() => (query = '')}>Clear filter</Button.Root>
					</EmptyState.Action>
				</EmptyState.Root>
			{/if}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
