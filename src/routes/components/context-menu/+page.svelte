<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luClipboard,
		luCopy,
		luScissors,
		luTrash2
	} from '@fractaldesign/icons/lucide';
	import { ContextMenu } from '@fractaldesign/fractalsvelte-ui/context-menu';
	import { OVERLAY_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/context-menu/api.md?raw';
	import comments from '../../../lib/components/context-menu/comments.md?raw';
	import demos from '../../../lib/components/context-menu/demos.md?raw';

	let lastCommand = $state('Right-click target above');
	let snapGrid = $state(true);
	let showGuides = $state(true);
	let zoomLevel = $state<'50%' | '100%' | '200%'>('100%');
	let arrangedOrder = $state('Original z-order');
</script>

<header class="page-header">
	<h1 class="page-title">Context Menu</h1>
	<p class="page-desc text-secondary">
		Pointer-anchored context menu opened on right-click or touch long-press inside target zones.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="canvas-actions"
		demos={demos}
		title="Canvas Actions"
		description="Right-click anywhere inside the dashed surface to trigger contextual clipboard operations."
		align="top"
	>
		<div class="box gap-md xcenter wfull">
			<ContextMenu.Root>
				<ContextMenu.Trigger class="wfull width-md box xcenter ycenter gap-sm ta-c">
					<span class="text-sm weight-500 text-primary">Right-click Canvas Target</span>
					<span class="text-xs text-muted">Last action: {lastCommand}</span>
				</ContextMenu.Trigger>
				<ContextMenu.Portal>
					<ContextMenu.Content>
						<ContextMenu.Group>
							<ContextMenu.GroupHeading>Clipboard</ContextMenu.GroupHeading>
							<ContextMenu.Item onSelect={() => (lastCommand = 'Cut Layer')}>
								<Icon icon={luScissors} size={15} />
								<span>Cut Layer</span>
							</ContextMenu.Item>
							<ContextMenu.Item onSelect={() => (lastCommand = 'Copy Style')}>
								<Icon icon={luCopy} size={15} />
								<span>Copy Style</span>
							</ContextMenu.Item>
							<ContextMenu.Item onSelect={() => (lastCommand = 'Paste Tokens')}>
								<Icon icon={luClipboard} size={15} />
								<span>Paste Tokens</span>
							</ContextMenu.Item>
						</ContextMenu.Group>
						<ContextMenu.Separator />
						<ContextMenu.Item
							tone="danger"
							onSelect={() => (lastCommand = 'Delete Selection')}
						>
							<Icon icon={luTrash2} size={15} />
							<span>Delete Selection</span>
						</ContextMenu.Item>
					</ContextMenu.Content>
				</ContextMenu.Portal>
			</ContextMenu.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="checkbox-and-radio"
		demos={demos}
		title="Checkbox & Radio Items"
		description="Stateful toggles and zoom preset radio options triggered via right-click."
		align="top"
	>
		<div class="box gap-md xcenter wfull">
			<ContextMenu.Root>
				<ContextMenu.Trigger class="wfull width-md box xcenter ycenter gap-sm ta-c">
					<span class="text-sm weight-500 text-primary">Right-click for Viewport Options</span>
					<span class="text-xs font-mono text-secondary">
						snap: {snapGrid} · guides: {showGuides} · zoom: {zoomLevel}
					</span>
				</ContextMenu.Trigger>
				<ContextMenu.Portal>
					<ContextMenu.Content width="width-sm">
						<ContextMenu.Group>
							<ContextMenu.GroupHeading inset>Canvas Aids</ContextMenu.GroupHeading>
							<ContextMenu.CheckboxItem bind:checked={snapGrid} closeOnSelect={false}>
								Snap to Grid
							</ContextMenu.CheckboxItem>
							<ContextMenu.CheckboxItem bind:checked={showGuides} closeOnSelect={false}>
								Show Smart Guides
							</ContextMenu.CheckboxItem>
						</ContextMenu.Group>
						<ContextMenu.Separator />
						<ContextMenu.RadioGroup bind:value={zoomLevel}>
							<ContextMenu.GroupHeading inset>Zoom</ContextMenu.GroupHeading>
							<ContextMenu.RadioItem value="50%">50%</ContextMenu.RadioItem>
							<ContextMenu.RadioItem value="100%">100%</ContextMenu.RadioItem>
							<ContextMenu.RadioItem value="200%">200%</ContextMenu.RadioItem>
						</ContextMenu.RadioGroup>
					</ContextMenu.Content>
				</ContextMenu.Portal>
			</ContextMenu.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="submenus"
		demos={demos}
		title="Submenus"
		description="Cascading arrangement options inside a pointer-triggered context menu."
		align="top"
	>
		<div class="box gap-md xcenter wfull">
			<ContextMenu.Root>
				<ContextMenu.Trigger class="wfull width-md box xcenter ycenter gap-sm ta-c">
					<span class="text-sm weight-500 text-primary">Right-click for Layer Ordering</span>
					<span class="text-xs font-mono text-secondary">{arrangedOrder}</span>
				</ContextMenu.Trigger>
				<ContextMenu.Portal>
					<ContextMenu.Content>
						<ContextMenu.Item onSelect={() => (arrangedOrder = 'Duplicated Frame')}>
							Duplicate Frame
						</ContextMenu.Item>
						<ContextMenu.Sub>
							<ContextMenu.SubTrigger>Arrange Order</ContextMenu.SubTrigger>
							<ContextMenu.Portal>
								<ContextMenu.SubContent>
									<ContextMenu.Item onSelect={() => (arrangedOrder = 'Brought to Front')}>
										Bring to Front
									</ContextMenu.Item>
									<ContextMenu.Item onSelect={() => (arrangedOrder = 'Moved Forward')}>
										Bring Forward
									</ContextMenu.Item>
									<ContextMenu.Item onSelect={() => (arrangedOrder = 'Sent to Back')}>
										Send to Back
									</ContextMenu.Item>
								</ContextMenu.SubContent>
							</ContextMenu.Portal>
						</ContextMenu.Sub>
					</ContextMenu.Content>
				</ContextMenu.Portal>
			</ContextMenu.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="Right-click each tile to compare all four Fractalstyler overlay surfaces."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md wfull">
			{#each OVERLAY_SURFACES as surface (surface)}
				<ContextMenu.Root>
					<ContextMenu.Trigger class="width-xs box xcenter ycenter ta-c" pad="pad-md">
						<span class="text-sm weight-500 text-primary">{surface}</span>
						<span class="text-xs text-muted">right-click</span>
					</ContextMenu.Trigger>
					<ContextMenu.Portal>
						<ContextMenu.Content {surface}>
							<ContextMenu.Group>
								<ContextMenu.GroupHeading>Surface: {surface}</ContextMenu.GroupHeading>
								<ContextMenu.Item>Inspect Element</ContextMenu.Item>
								<ContextMenu.Item>Copy Class List</ContextMenu.Item>
							</ContextMenu.Group>
						</ContextMenu.Content>
					</ContextMenu.Portal>
				</ContextMenu.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
