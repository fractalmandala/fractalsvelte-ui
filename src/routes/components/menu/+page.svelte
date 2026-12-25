<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luBell,
		luCopy,
		luDownload,
		luFileText,
		luPlus,
		luStar,
		luTag,
		luTrash2,
		luUser
	} from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Menu } from '@fractaldesign/fractalsvelte-ui/menu';
	import { OVERLAY_SURFACES, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/menu/api.md?raw';
	import comments from '../../../lib/components/menu/comments.md?raw';
	import demos from '../../../lib/components/menu/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let lastAction = $state('None yet');
	let showGrid = $state(true);
	let showRulers = $state(false);
	let density = $state<'compact' | 'comfortable' | 'spacious'>('comfortable');
	let theme = $state<'fractalsvelte' | 'aurora' | 'mono'>('fractalsvelte');
	let menuOpen = $state(false);
	let openCount = $state(0);

	function handleOpenChange(next: boolean) {
		if (next) openCount += 1;
	}
</script>

<header class="page-header">
	<h1 class="page-title">Menu</h1>
	<p class="page-desc text-secondary">
		The shared item and list layer behind every menu family: actions, toggles, radio options, and
		cascading submenus in one floating panel.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="action-list"
		demos={demos}
		title="Action List"
		description="Grouped items with leading icons, shortcut hints, separators, and a destructive tone item."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menu.Root>
				<Menu.Trigger variant="primary">
					<span>Canvas Actions</span>
					<Icon icon={luPlus} size={15} />
				</Menu.Trigger>
				<Menu.Portal>
					<Menu.Content width="width-sm">
						<Menu.Arrow />
						<Menu.Group>
							<Menu.GroupHeading>Document</Menu.GroupHeading>
							<Menu.Item onSelect={() => (lastAction = 'New Frame')}>
								<Icon icon={luFileText} size={15} />
								<span>New Frame</span>
								<Menu.Shortcut>N</Menu.Shortcut>
							</Menu.Item>
							<Menu.Item onSelect={() => (lastAction = 'Duplicate Token')}>
								<Icon icon={luCopy} size={15} />
								<span>Duplicate Token</span>
								<Menu.Shortcut>Cmd D</Menu.Shortcut>
							</Menu.Item>
						</Menu.Group>
						<Menu.Separator />
						<Menu.Group>
							<Menu.GroupHeading>Library</Menu.GroupHeading>
							<Menu.Item onSelect={() => (lastAction = 'Star Palette')}>
								<Icon icon={luStar} size={15} />
								<span>Star Palette</span>
							</Menu.Item>
							<Menu.Item onSelect={() => (lastAction = 'Tag Components')}>
								<Icon icon={luTag} size={15} />
								<span>Tag Components</span>
							</Menu.Item>
							<Menu.Item disabled>
								<Icon icon={luUser} size={15} />
								<span>Invite Collaborator</span>
							</Menu.Item>
						</Menu.Group>
						<Menu.Separator />
						<Menu.Item tone="danger" onSelect={() => (lastAction = 'Delete Draft')}>
							<Icon icon={luTrash2} size={15} />
							<span>Delete Draft</span>
							<Menu.Shortcut>Shift Del</Menu.Shortcut>
						</Menu.Item>
					</Menu.Content>
				</Menu.Portal>
			</Menu.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Last action:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastAction}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="checkbox-and-radio"
		demos={demos}
		title="Checkbox & Radio Items"
		description="Persistent checkbox toggles and mutually exclusive radio groups sharing one menu."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menu.Root>
				<Menu.Trigger variant="outline">View Settings</Menu.Trigger>
				<Menu.Portal>
					<Menu.Content width="width-sm">
						<Menu.Arrow />
						<Menu.Group>
							<Menu.GroupHeading inset>Overlays</Menu.GroupHeading>
							<Menu.CheckboxItem bind:checked={showGrid} closeOnSelect={false}>
								Show Layout Grid
							</Menu.CheckboxItem>
							<Menu.CheckboxItem bind:checked={showRulers} closeOnSelect={false}>
								Show Pixel Rulers
							</Menu.CheckboxItem>
						</Menu.Group>
						<Menu.Separator />
						<Menu.RadioGroup bind:value={density}>
							<Menu.GroupHeading inset>Density</Menu.GroupHeading>
							<Menu.RadioItem value="compact">Compact</Menu.RadioItem>
							<Menu.RadioItem value="comfortable">Comfortable</Menu.RadioItem>
							<Menu.RadioItem value="spacious">Spacious</Menu.RadioItem>
						</Menu.RadioGroup>
						<Menu.Separator />
						<Menu.RadioGroup bind:value={theme}>
							<Menu.GroupHeading inset>Theme</Menu.GroupHeading>
							<Menu.RadioItem value="fractalsvelte">Fractalsvelte</Menu.RadioItem>
							<Menu.RadioItem value="aurora">Aurora</Menu.RadioItem>
							<Menu.RadioItem value="mono">Mono</Menu.RadioItem>
						</Menu.RadioGroup>
					</Menu.Content>
				</Menu.Portal>
			</Menu.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>grid: {showGrid}</span>
				<span>rulers: {showRulers}</span>
				<span>density: {density}</span>
				<span>theme: {theme}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="submenus"
		demos={demos}
		title="Cascading Submenus"
		description="Nested Sub parts opened by pointer hover or ArrowRight on the sub trigger."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Menu.Root>
				<Menu.Trigger variant="outline">Export Bundle</Menu.Trigger>
				<Menu.Portal>
					<Menu.Content width="width-sm">
						<Menu.Arrow />
						<Menu.Item onSelect={() => (lastAction = 'Copy Registry JSON')}>
							<Icon icon={luCopy} size={15} />
							<span>Copy Registry JSON</span>
						</Menu.Item>
						<Menu.Sub>
							<Menu.SubTrigger>
								<Icon icon={luDownload} size={15} />
								<span>Export As</span>
							</Menu.SubTrigger>
							<Menu.Portal>
								<Menu.SubContent>
									<Menu.Item onSelect={() => (lastAction = 'SVG Vector')}>
										SVG Vector
									</Menu.Item>
									<Menu.Item onSelect={() => (lastAction = 'PNG Image')}>
										PNG Image
									</Menu.Item>
									<Menu.Sub>
										<Menu.SubTrigger>Document Format</Menu.SubTrigger>
										<Menu.Portal>
											<Menu.SubContent>
												<Menu.Item onSelect={() => (lastAction = 'Markdown Docs')}>
													Markdown
												</Menu.Item>
												<Menu.Item onSelect={() => (lastAction = 'HTML Docs')}>
													HTML
												</Menu.Item>
											</Menu.SubContent>
										</Menu.Portal>
									</Menu.Sub>
								</Menu.SubContent>
							</Menu.Portal>
						</Menu.Sub>
					</Menu.Content>
				</Menu.Portal>
			</Menu.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Selection:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastAction}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Overlay surfaces and width-* panel rungs on the same item list."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<Menu.Root>
						<Menu.Trigger variant="outline">{surface}</Menu.Trigger>
						<Menu.Portal>
							<Menu.Content {surface}>
								<Menu.Arrow />
								<Menu.Group>
									<Menu.GroupHeading>Surface: {surface}</Menu.GroupHeading>
									<Menu.Item>Inspect Layers</Menu.Item>
									<Menu.Item>Reset Tokens</Menu.Item>
								</Menu.Group>
							</Menu.Content>
						</Menu.Portal>
					</Menu.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<Menu.Root>
						<Menu.Trigger variant="secondary" size="h-bs">{width}</Menu.Trigger>
						<Menu.Portal>
							<Menu.Content {width}>
								<Menu.Arrow />
								<Menu.Group>
									<Menu.GroupHeading>Width: {width}</Menu.GroupHeading>
									<Menu.Item>Panel width resolved via {width}</Menu.Item>
									<Menu.Item>Secondary item label</Menu.Item>
								</Menu.Group>
							</Menu.Content>
						</Menu.Portal>
					</Menu.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="icon-only-trigger"
		demos={demos}
		title="Icon-Only Trigger & Controlled Open"
		description="Compact square trigger with bind:open state and an event readout."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-md">
				<Menu.Root bind:open={menuOpen} onOpenChange={handleOpenChange}>
					<Menu.Trigger variant="ghost" iconOnly aria-label="Notification actions">
						<Icon icon={luBell} size={16} />
					</Menu.Trigger>
					<Menu.Portal>
						<Menu.Content width="width-sm">
							<Menu.Group>
								<Menu.GroupHeading>Notifications</Menu.GroupHeading>
								<Menu.Item onSelect={() => (lastAction = 'Mark All Read')}>
									Mark All Read
								</Menu.Item>
								<Menu.Item onSelect={() => (lastAction = 'Mute Workspace')}>
									Mute Workspace
								</Menu.Item>
							</Menu.Group>
						</Menu.Content>
					</Menu.Portal>
				</Menu.Root>

				<Button.Root
					variant={menuOpen ? 'primary' : 'outline'}
					size="h-bs"
					onclick={() => (menuOpen = !menuOpen)}
				>
					<span>{menuOpen ? 'Close Menu' : 'Open Menu'}</span>
				</Button.Root>

				<div class="row ycenter gap-sm text-sm text-secondary">
					<span>Opens recorded:</span>
					<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
						{openCount}
					</span>
				</div>
			</div>

			<p class="text-xs text-muted">
				Both the trigger and the button drive the same
				<span class="font-mono">bind:open</span> state; the last pick was
				<span class="font-mono text-primary">{lastAction}</span>.
			</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
