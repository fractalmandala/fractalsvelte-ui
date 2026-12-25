<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luCopy,
		luDownload,
		luEllipsis,
		luPlus,
		luSettings,
		luTrash2,
		luUser
	} from '@fractaldesign/icons/lucide';
	import { DropdownMenu } from '@fractaldesign/fractalsvelte-ui/dropdown-menu';
	import { OVERLAY_SURFACES, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/dropdown-menu/api.md?raw';
	import comments from '../../../lib/components/dropdown-menu/comments.md?raw';
	import demos from '../../../lib/components/dropdown-menu/demos.md?raw';

	const DEMO_WIDTHS: readonly Width[] = ['width-xs', 'width-sm', 'width-md'];

	let lastAction = $state('None selected');
	let showGrid = $state(true);
	let showRulers = $state(false);
	let density = $state<'compact' | 'comfortable' | 'spacious'>('comfortable');
	let lastExport = $state('None exported');
</script>

<header class="page-header">
	<h1 class="page-title">Dropdown Menu</h1>
	<p class="page-desc text-secondary">
		Button-triggered floating menu with action groups, checkboxes, radio items, and submenus.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="actions-and-groups"
		demos={demos}
		title="Actions & Groups"
		description="Grouped menu actions with icons, divider separator, and destructive tone item."
		align="top"
	>
		<div class="box gap-md xcenter">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger variant="primary">
					<span>Workspace Actions</span>
					<Icon icon={luEllipsis} size={16} />
				</DropdownMenu.Trigger>
				<DropdownMenu.Portal>
					<DropdownMenu.Content>
						<DropdownMenu.Arrow />
						<DropdownMenu.Group>
							<DropdownMenu.GroupHeading>Project</DropdownMenu.GroupHeading>
							<DropdownMenu.Item onSelect={() => (lastAction = 'New Component')}>
								<Icon icon={luPlus} size={15} />
								<span>New Component</span>
							</DropdownMenu.Item>
							<DropdownMenu.Item onSelect={() => (lastAction = 'Duplicate Token')}>
								<Icon icon={luCopy} size={15} />
								<span>Duplicate Token</span>
							</DropdownMenu.Item>
						</DropdownMenu.Group>
						<DropdownMenu.Separator />
						<DropdownMenu.Group>
							<DropdownMenu.GroupHeading>Account</DropdownMenu.GroupHeading>
							<DropdownMenu.Item onSelect={() => (lastAction = 'Profile')}>
								<Icon icon={luUser} size={15} />
								<span>Profile</span>
							</DropdownMenu.Item>
							<DropdownMenu.Item onSelect={() => (lastAction = 'Preferences')}>
								<Icon icon={luSettings} size={15} />
								<span>Preferences</span>
							</DropdownMenu.Item>
						</DropdownMenu.Group>
						<DropdownMenu.Separator />
						<DropdownMenu.Item
							tone="danger"
							onSelect={() => (lastAction = 'Delete Draft')}
						>
							<Icon icon={luTrash2} size={15} />
							<span>Delete Draft</span>
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Portal>
			</DropdownMenu.Root>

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
		description="Persistent checkbox toggles and mutually exclusive radio selection inside a dropdown."
		align="top"
	>
		<div class="box gap-md xcenter">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger variant="outline">View Settings</DropdownMenu.Trigger>
				<DropdownMenu.Portal>
					<DropdownMenu.Content width="width-sm">
						<DropdownMenu.Arrow />
						<DropdownMenu.Group>
							<DropdownMenu.GroupHeading inset>Overlays</DropdownMenu.GroupHeading>
							<DropdownMenu.CheckboxItem bind:checked={showGrid} closeOnSelect={false}>
								Show Layout Grid
							</DropdownMenu.CheckboxItem>
							<DropdownMenu.CheckboxItem bind:checked={showRulers} closeOnSelect={false}>
								Show Pixel Rulers
							</DropdownMenu.CheckboxItem>
						</DropdownMenu.Group>
						<DropdownMenu.Separator />
						<DropdownMenu.RadioGroup bind:value={density}>
							<DropdownMenu.GroupHeading inset>Density</DropdownMenu.GroupHeading>
							<DropdownMenu.RadioItem value="compact">Compact</DropdownMenu.RadioItem>
							<DropdownMenu.RadioItem value="comfortable">Comfortable</DropdownMenu.RadioItem>
							<DropdownMenu.RadioItem value="spacious">Spacious</DropdownMenu.RadioItem>
						</DropdownMenu.RadioGroup>
					</DropdownMenu.Content>
				</DropdownMenu.Portal>
			</DropdownMenu.Root>

			<div class="row wrap xcenter ycenter gap-sm text-xs font-mono text-secondary">
				<span>grid: {showGrid}</span>
				<span>rulers: {showRulers}</span>
				<span>density: {density}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="submenus"
		demos={demos}
		title="Nested Submenus"
		description="Cascading submenu opened via pointer hover or ArrowRight on SubTrigger."
		align="top"
	>
		<div class="box gap-md xcenter">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger variant="outline">Export Bundle</DropdownMenu.Trigger>
				<DropdownMenu.Portal>
					<DropdownMenu.Content width="width-sm">
						<DropdownMenu.Arrow />
						<DropdownMenu.Item onSelect={() => (lastExport = 'Copy Registry JSON')}>
							<Icon icon={luCopy} size={15} />
							<span>Copy Registry JSON</span>
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<Icon icon={luDownload} size={15} />
								<span>Export As</span>
							</DropdownMenu.SubTrigger>
							<DropdownMenu.Portal>
								<DropdownMenu.SubContent>
									<DropdownMenu.Item onSelect={() => (lastExport = 'SVG Vector')}>
										SVG Vector
									</DropdownMenu.Item>
									<DropdownMenu.Item onSelect={() => (lastExport = 'PNG Image')}>
										PNG Image
									</DropdownMenu.Item>
									<DropdownMenu.Item onSelect={() => (lastExport = 'Markdown Docs')}>
										Markdown Docs
									</DropdownMenu.Item>
								</DropdownMenu.SubContent>
							</DropdownMenu.Portal>
						</DropdownMenu.Sub>
					</DropdownMenu.Content>
				</DropdownMenu.Portal>
			</DropdownMenu.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Export target:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastExport}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces-and-widths"
		demos={demos}
		title="Surfaces & Widths"
		description="Overlay surfaces and width-* menu panel rungs."
		align="top"
	>
		<div class="box gap-md xcenter">
			<div class="row wrap xcenter ycenter gap-sm">
				{#each OVERLAY_SURFACES as surface (surface)}
					<DropdownMenu.Root>
						<DropdownMenu.Trigger variant="outline">{surface}</DropdownMenu.Trigger>
						<DropdownMenu.Portal>
							<DropdownMenu.Content {surface}>
								<DropdownMenu.Arrow />
								<DropdownMenu.Group>
									<DropdownMenu.GroupHeading>Surface: {surface}</DropdownMenu.GroupHeading>
									<DropdownMenu.Item>Inspect Layers</DropdownMenu.Item>
									<DropdownMenu.Item>Reset Tokens</DropdownMenu.Item>
								</DropdownMenu.Group>
							</DropdownMenu.Content>
						</DropdownMenu.Portal>
					</DropdownMenu.Root>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-sm">
				{#each DEMO_WIDTHS as width (width)}
					<DropdownMenu.Root>
						<DropdownMenu.Trigger variant="secondary" size="h-bs">{width}</DropdownMenu.Trigger>
						<DropdownMenu.Portal>
							<DropdownMenu.Content {width}>
								<DropdownMenu.Arrow />
								<DropdownMenu.Group>
									<DropdownMenu.GroupHeading>Width: {width}</DropdownMenu.GroupHeading>
									<DropdownMenu.Item>Panel width resolved via {width}</DropdownMenu.Item>
									<DropdownMenu.Item>Secondary item label</DropdownMenu.Item>
								</DropdownMenu.Group>
							</DropdownMenu.Content>
						</DropdownMenu.Portal>
					</DropdownMenu.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
