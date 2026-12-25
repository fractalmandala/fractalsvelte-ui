<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luFileText,
		luFolder,
		luFolderOpen,
		luGitBranch,
		luRocket
	} from '@fractaldesign/icons/lucide';
	import { Tree, type TreeIndent } from '@fractaldesign/fractalsvelte-ui/tree';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/tree/api.md?raw';
	import comments from '../../../lib/components/tree/comments.md?raw';
	import demos from '../../../lib/components/tree/demos.md?raw';

	interface TreeNode {
		value: string;
		label: string;
		blob?: number;
		children?: TreeNode[];
	}

	const PROJECT: TreeNode[] = [
		{
			value: 'src',
			label: 'src',
			children: [
				{
					value: 'src/lib',
					label: 'lib',
					children: [
						{
							value: 'src/lib/components',
							label: 'components',
							children: [
								{ value: 'src/lib/components/tree', label: 'tree', blob: 5 },
								{ value: 'src/lib/components/listbox', label: 'listbox', blob: 7 }
							]
						},
						{ value: 'src/lib/tokens.ts', label: 'tokens.ts', blob: 144 }
					]
				},
				{
					value: 'src/routes',
					label: 'routes',
					children: [
						{ value: 'src/routes/+layout.svelte', label: '+layout.svelte', blob: 210 },
						{ value: 'src/routes/+page.svelte', label: '+page.svelte', blob: 38 }
					]
				}
			]
		},
		{
			value: 'scripts',
			label: 'scripts',
			children: [{ value: 'scripts/gate.ts', label: 'gate.ts', blob: 408 }]
		},
		{ value: 'package.json', label: 'package.json', blob: 96 }
	];

	const INDENTS: TreeIndent[] = ['pl-xs', 'pl-sm', 'pl-md', 'pl-bs'];

	function countNodes(nodes: TreeNode[]): number {
		return nodes.reduce((total, node) => total + 1 + countNodes(node.children ?? []), 0);
	}

	const TOTAL = countNodes(PROJECT);

	let single = $state('src/lib/tokens.ts');
	let singleExpanded = $state<string[]>(['src', 'src/lib']);
	let multi = $state<string[]>(['src/routes/+page.svelte']);
	let multiExpanded = $state<string[]>(['src']);
	let rungValue = $state('src/lib/components');
	let rungExpanded = $state<string[]>(['src', 'src/lib']);
	let annotated = $state('src/lib');
	let locked = $state('a-1');
</script>

<header class="page-header">
	<h1 class="page-title">Tree</h1>
	<p class="page-desc text-secondary">
		Hand-rolled ARIA tree view with roving tabindex, arrow-key expansion and typeahead.
	</p>
</header>

<article class="page-content">
	{#snippet branch(nodes: TreeNode[])}
		{#each nodes as node (node.value)}
			<Tree.Item value={node.value} label={node.label}>
				{#if node.children}
					{@render branch(node.children)}
				{/if}
			</Tree.Item>
		{/each}
	{/snippet}

	{#snippet annotatedBranch(nodes: TreeNode[])}
		{#each nodes as node (node.value)}
			<Tree.Item value={node.value} label={node.label}>
				{#snippet leading(state)}
					<span class={state.selected ? 'text-theme' : 'text-muted'}>
						<Icon
							icon={state.branch ? (state.expanded ? luFolderOpen : luFolder) : luFileText}
							size={14}
						/>
					</span>
				{/snippet}
				{#snippet trailing(state)}
					<span class={state.focused ? 'text-primary' : 'text-muted'}>
						{node.children ? `${node.children.length} children` : `${node.blob ?? 0} lines`}
					</span>
				{/snippet}
				{#if node.children}
					{@render annotatedBranch(node.children)}
				{/if}
			</Tree.Item>
		{/each}
	{/snippet}

	<PreviewStage
		demo="basic"
		demos={demos}
		title="Single Selection"
		description="Right and Left arrows expand or collapse, Up and Down walk the visible rows, Enter selects, and only the active row holds a tab stop."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Tree.Root
				bind:value={single}
				bind:expanded={singleExpanded}
				label="Project files"
				selectOnFocus
			>
				{@render branch(PROJECT)}
			</Tree.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>selected:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{single || 'none'}
				</span>
				<span>open:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{singleExpanded.join(', ') || 'none'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiple"
		demos={demos}
		title="Multiple Selection"
		description="Arrows move focus without changing the selection; Ctrl or Cmd click toggles, Shift click ranges, Ctrl+A takes every visible node."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Tree.Root
				type="multiple"
				bind:value={multi}
				bind:expanded={multiExpanded}
				label="Dependency tree"
			>
				{@render branch(PROJECT)}
			</Tree.Root>
			<div class="box gap-xs ta-l wfull min0">
				<span class="text-xs text-muted">{multi.length} of {TOTAL} nodes selected</span>
				<span class="row wrap ycenter gap-xs text-xs font-mono">
					{#each multi as chosen (chosen)}
						<span class="px-xs py-xs mincurved bg-panel border-subtle text-theme">{chosen}</span>
					{/each}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="indent-rungs"
		demos={demos}
		title="Indent Rungs"
		description="Depth comes from the `pl-*` spacing utility applied to each open group, never from inline styles."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-lg wfull min0">
			{#each INDENTS as indent (indent)}
				<div class="box gap-xs min0">
					<span class="text-xs font-mono text-muted">{indent}</span>
					<Tree.Root
						{indent}
						bind:value={rungValue}
						bind:expanded={rungExpanded}
						label="Tree indented with {indent}"
					>
						{@render branch(PROJECT)}
					</Tree.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="rows-and-icons"
		demos={demos}
		title="Row Slots"
		description="`leading` swaps folder glyphs as branches open, `trailing` reports child counts and file sizes."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Tree.Root bind:value={annotated} expanded={['src', 'src/lib']} label="Annotated tree">
				{@render annotatedBranch(PROJECT)}
			</Tree.Root>
			<p class="text-xs font-mono text-secondary">node: {annotated || 'none'}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Disabled, Seeded & Empty"
		description="A locked tree, a tree with one disabled branch and a seeded open row, and an empty tree falling back to Tree.Empty."
		align="top"
	>
		<div class="box gap-lg wfull measure-md">
			<Tree.Root disabled label="Locked tree">
				{@render branch(PROJECT.slice(1))}
			</Tree.Root>

			<Tree.Root bind:value={locked} label="Tree with a locked branch">
				<Tree.Item value="a" label="Selectable branch" defaultExpanded>
					<Tree.Item value="a-1" label="Child one" />
					<Tree.Item value="a-2" label="Child two" />
				</Tree.Item>
				<Tree.Item value="b" label="Locked branch" disabled defaultExpanded>
					<Tree.Item value="b-1" label="Unreachable child" />
				</Tree.Item>
			</Tree.Root>

			<Tree.Root label="Empty tree">
				<Tree.Empty text="This workspace has no files yet." />
			</Tree.Root>

			<div class="box gap-xs ta-l wfull min0 text-xs text-secondary">
				<span class="row ycenter gap-xs">
					<span aria-hidden="true"><Icon icon={luGitBranch} size={13} /></span>
					<span>Space toggles a branch, Enter selects any row</span>
				</span>
				<span class="row ycenter gap-xs">
					<span aria-hidden="true"><Icon icon={luRocket} size={13} /></span>
					<span>asterisk collapses every sibling branch at the focused level</span>
				</span>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
