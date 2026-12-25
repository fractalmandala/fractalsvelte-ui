<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luAlignCenterVertical,
		luAlignEndVertical,
		luAlignStartVertical,
		luBold,
		luItalic,
		luRedo2,
		luUnderline,
		luUndo2
	} from '@fractaldesign/icons/lucide';
	import { Separator } from '@fractaldesign/fractalsvelte-ui/separator';
	import { Toolbar } from '@fractaldesign/fractalsvelte-ui/toolbar';
	import { INLINE_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/toolbar/api.md?raw';
	import comments from '../../../lib/components/toolbar/comments.md?raw';
	import demos from '../../../lib/components/toolbar/demos.md?raw';

	let textStyles = $state<string[]>(['bold']);
	let alignment = $state('left');
	let historyAction = $state('Ready');
</script>

<header class="page-header">
	<h1 class="page-title">Toolbar</h1>
	<p class="page-desc text-secondary">
		Roving-focus horizontal or vertical container grouping toggle items, buttons, and links.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="editor-bar"
		demos={demos}
		title="Editor Formatting Bar"
		description="Combines a multiple-select style group, single-select alignment group, standalone buttons, and link."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Toolbar.Root>
				<Toolbar.Group type="multiple" bind:value={textStyles}>
					<Toolbar.GroupItem value="bold" iconOnly aria-label="Toggle bold">
						<Icon icon={luBold} size={15} />
					</Toolbar.GroupItem>
					<Toolbar.GroupItem value="italic" iconOnly aria-label="Toggle italic">
						<Icon icon={luItalic} size={15} />
					</Toolbar.GroupItem>
					<Toolbar.GroupItem value="underline" iconOnly aria-label="Toggle underline">
						<Icon icon={luUnderline} size={15} />
					</Toolbar.GroupItem>
				</Toolbar.Group>

				<Separator.Root orientation="vertical" size="h-md" />

				<Toolbar.Group type="single" bind:value={alignment}>
					<Toolbar.GroupItem value="left" iconOnly aria-label="Align left">
						<Icon icon={luAlignStartVertical} size={15} />
					</Toolbar.GroupItem>
					<Toolbar.GroupItem value="center" iconOnly aria-label="Align center">
						<Icon icon={luAlignCenterVertical} size={15} />
					</Toolbar.GroupItem>
					<Toolbar.GroupItem value="right" iconOnly aria-label="Align right">
						<Icon icon={luAlignEndVertical} size={15} />
					</Toolbar.GroupItem>
				</Toolbar.Group>

				<Separator.Root orientation="vertical" size="h-md" />

				<Toolbar.Button iconOnly aria-label="Undo" onclick={() => (historyAction = 'Undo step')}>
					<Icon icon={luUndo2} size={15} />
				</Toolbar.Button>
				<Toolbar.Button iconOnly aria-label="Redo" onclick={() => (historyAction = 'Redo step')}>
					<Icon icon={luRedo2} size={15} />
				</Toolbar.Button>

				<Separator.Root orientation="vertical" size="h-md" />

				<Toolbar.Link href="#shortcuts" onclick={(e) => e.preventDefault()}>
					Shortcuts
				</Toolbar.Link>
			</Toolbar.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>formats: {textStyles.length ? textStyles.join(', ') : 'none'}</span>
				<span>align: {alignment || 'none'}</span>
				<span>action: {historyAction}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Horizontal and vertical toolbars rendered together with axis-appropriate arrow navigation."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">horizontal</span>
				<Toolbar.Root orientation="horizontal">
					<Toolbar.Button onclick={() => (historyAction = 'Bold')}>Bold</Toolbar.Button>
					<Toolbar.Button onclick={() => (historyAction = 'Italic')}>Italic</Toolbar.Button>
					<Toolbar.Button onclick={() => (historyAction = 'Code')}>Code</Toolbar.Button>
				</Toolbar.Root>
			</div>

			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">vertical</span>
				<Toolbar.Root orientation="vertical">
					<Toolbar.Button iconOnly aria-label="Align start" onclick={() => (historyAction = 'Align Start')}>
						<Icon icon={luAlignStartVertical} size={15} />
					</Toolbar.Button>
					<Toolbar.Button iconOnly aria-label="Align middle" onclick={() => (historyAction = 'Align Middle')}>
						<Icon icon={luAlignCenterVertical} size={15} />
					</Toolbar.Button>
					<Toolbar.Button iconOnly aria-label="Align end" onclick={() => (historyAction = 'Align End')}>
						<Icon icon={luAlignEndVertical} size={15} />
					</Toolbar.Button>
				</Toolbar.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="All five inline Fractalstyler container surfaces applied to Toolbar.Root."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each INLINE_SURFACES as surface (surface)}
				<div class="box gap-sm xcenter">
					<span class="text-xs font-mono text-secondary">{surface}</span>
					<Toolbar.Root {surface}>
						<Toolbar.Button>Cut</Toolbar.Button>
						<Toolbar.Button>Copy</Toolbar.Button>
						<Toolbar.Button>Paste</Toolbar.Button>
					</Toolbar.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Enabled toolbar compared against disabled action controls and disabled group."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-lg">
			<div class="box gap-sm xcenter">
				<span class="text-xs text-secondary">Enabled</span>
				<Toolbar.Root>
					<Toolbar.Button>Undo</Toolbar.Button>
					<Toolbar.Button>Redo</Toolbar.Button>
				</Toolbar.Root>
			</div>

			<div class="box gap-sm xcenter">
				<span class="text-xs text-muted">Disabled Controls</span>
				<Toolbar.Root>
					<Toolbar.Button disabled>Undo</Toolbar.Button>
					<Toolbar.Button disabled>Redo</Toolbar.Button>
				</Toolbar.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
