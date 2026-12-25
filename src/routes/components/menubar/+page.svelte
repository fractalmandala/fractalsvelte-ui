<script lang="ts">
	import { Menubar } from '@fractaldesign/fractalsvelte-ui/menubar';
	import { INLINE_SURFACES, type InlineSurface, type OverlaySurface } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/menubar/api.md?raw';
	import comments from '../../../lib/components/menubar/comments.md?raw';
	import demos from '../../../lib/components/menubar/demos.md?raw';

	const OVERLAY_BY_BAR: Record<InlineSurface, OverlaySurface> = {
		outlined: 'elevated',
		vacant: 'elevated',
		elevated: 'elevated',
		paneled: 'paneled',
		glass: 'glass'
	};

	let lastCommand = $state('Idle');
	let showSidebar = $state(true);
	let wordWrap = $state(false);
	let panelPosition = $state<'bottom' | 'right'>('bottom');
	let shareTarget = $state('None');
</script>

<header class="page-header">
	<h1 class="page-title">Menubar</h1>
	<p class="page-desc text-secondary">
		Desktop-style top bar of roving-focus dropdown menus supporting hover switching and arrow-key
		navigation.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="application-bar"
		demos={demos}
		title="Application Bar"
		description="Open File, Edit, or View and press Left/Right arrow keys to switch active menus seamlessly."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menubar.Root>
				<Menubar.Menu value="file">
					<Menubar.Trigger>File</Menubar.Trigger>
					<Menubar.Portal>
						<Menubar.Content>
							<Menubar.Item onSelect={() => (lastCommand = 'File → New Tab')}>
								New Tab
							</Menubar.Item>
							<Menubar.Item onSelect={() => (lastCommand = 'File → New Window')}>
								New Window
							</Menubar.Item>
							<Menubar.Separator />
							<Menubar.Item onSelect={() => (lastCommand = 'File → Print')}>
								Print
							</Menubar.Item>
						</Menubar.Content>
					</Menubar.Portal>
				</Menubar.Menu>

				<Menubar.Menu value="edit">
					<Menubar.Trigger>Edit</Menubar.Trigger>
					<Menubar.Portal>
						<Menubar.Content>
							<Menubar.Item onSelect={() => (lastCommand = 'Edit → Undo')}>
								Undo
							</Menubar.Item>
							<Menubar.Item onSelect={() => (lastCommand = 'Edit → Redo')}>
								Redo
							</Menubar.Item>
							<Menubar.Separator />
							<Menubar.Item onSelect={() => (lastCommand = 'Edit → Copy')}>
								Copy
							</Menubar.Item>
						</Menubar.Content>
					</Menubar.Portal>
				</Menubar.Menu>

				<Menubar.Menu value="view">
					<Menubar.Trigger>View</Menubar.Trigger>
					<Menubar.Portal>
						<Menubar.Content>
							<Menubar.Item onSelect={() => (lastCommand = 'View → Zoom In')}>
								Zoom In
							</Menubar.Item>
							<Menubar.Item onSelect={() => (lastCommand = 'View → Reset Zoom')}>
								Reset Zoom
							</Menubar.Item>
						</Menubar.Content>
					</Menubar.Portal>
				</Menubar.Menu>
			</Menubar.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Executed:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastCommand}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="checkbox-and-radio"
		demos={demos}
		title="Checkbox & Radio State"
		description="Inspect stateful checkboxes and radio group items bound from a menubar panel."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menubar.Root>
				<Menubar.Menu value="appearance">
					<Menubar.Trigger>Appearance</Menubar.Trigger>
					<Menubar.Portal>
						<Menubar.Content width="width-sm">
							<Menubar.Group>
								<Menubar.GroupHeading inset>Workspace</Menubar.GroupHeading>
								<Menubar.CheckboxItem bind:checked={showSidebar} closeOnSelect={false}>
									Show Primary Sidebar
								</Menubar.CheckboxItem>
								<Menubar.CheckboxItem bind:checked={wordWrap} closeOnSelect={false}>
									Toggle Word Wrap
								</Menubar.CheckboxItem>
							</Menubar.Group>
							<Menubar.Separator />
							<Menubar.RadioGroup bind:value={panelPosition}>
								<Menubar.GroupHeading inset>Panel Dock</Menubar.GroupHeading>
								<Menubar.RadioItem value="bottom">Bottom Dock</Menubar.RadioItem>
								<Menubar.RadioItem value="right">Right Dock</Menubar.RadioItem>
							</Menubar.RadioGroup>
						</Menubar.Content>
					</Menubar.Portal>
				</Menubar.Menu>
			</Menubar.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>sidebar: {showSidebar}</span>
				<span>wordWrap: {wordWrap}</span>
				<span>dock: {panelPosition}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="submenus"
		demos={demos}
		title="Submenus"
		description="Nested Sub / SubTrigger / SubContent launched from inside a menubar dropdown."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menubar.Root>
				<Menubar.Menu value="share-menu">
					<Menubar.Trigger>Publish</Menubar.Trigger>
					<Menubar.Portal>
						<Menubar.Content>
							<Menubar.Item onSelect={() => (shareTarget = 'Validate Package')}>
								Validate Package
							</Menubar.Item>
							<Menubar.Sub>
								<Menubar.SubTrigger>Share Artifact</Menubar.SubTrigger>
								<Menubar.Portal>
									<Menubar.SubContent>
										<Menubar.Item onSelect={() => (shareTarget = 'Copy Package URL')}>
											Copy Package URL
										</Menubar.Item>
										<Menubar.Item onSelect={() => (shareTarget = 'Export Tarball')}>
											Export Tarball
										</Menubar.Item>
									</Menubar.SubContent>
								</Menubar.Portal>
							</Menubar.Sub>
						</Menubar.Content>
					</Menubar.Portal>
				</Menubar.Menu>
			</Menubar.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Publish action:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{shareTarget}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="Compare Fractalstyler inline bar surfaces across elevated, outlined, vacant, paneled, and glass."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			{#each INLINE_SURFACES as surface (surface)}
				<Menubar.Root {surface}>
					<Menubar.Menu value="bar">
						<Menubar.Trigger>{surface}</Menubar.Trigger>
						<Menubar.Portal>
							<Menubar.Content surface={OVERLAY_BY_BAR[surface]}>
								<Menubar.Item>Bar surface: {surface}</Menubar.Item>
								<Menubar.Item>Menu surface: {OVERLAY_BY_BAR[surface]}</Menubar.Item>
							</Menubar.Content>
						</Menubar.Portal>
					</Menubar.Menu>
				</Menubar.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
