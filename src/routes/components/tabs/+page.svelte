<script lang="ts">
	import { Tabs } from '@fractaldesign/fractalsvelte-ui/tabs';
	import { CONTROL_SHAPES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/tabs/api.md?raw';
	import comments from '../../../lib/components/tabs/comments.md?raw';
	import demos from '../../../lib/components/tabs/demos.md?raw';

	const TRIGGER_SIZES: readonly Size[] = ['h-sm', 'h-md', 'h-bs', 'h-lg'];

	let horizontalTab = $state('account');
	let verticalTab = $state('account');
	let sizeTab = $state('h-bs');
	let shapeTab = $state('mincurved');
	let autoTab = $state('account');
	let manualTab = $state('account');
</script>

<header class="page-header">
	<h1 class="page-title">Tabs</h1>
	<p class="page-desc text-secondary">
		Layered sections toggled by clicking tab triggers or navigating with arrow keys.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="orientations"
		demos={demos}
		title="Orientations"
		description="Horizontal and vertical tab lists shown simultaneously."
		align="top"
	>
		<div class="box gap-lg wfull width-lg">
			<div class="box gap-sm wfull">
				<div class="text-xs text-muted tt-u weight-600">Horizontal ({horizontalTab})</div>
				<Tabs.Root bind:value={horizontalTab} orientation="horizontal" class="wfull">
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="account" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">
							Manage profile name, email address, and linked sign-in providers.
						</p>
					</Tabs.Content>
					<Tabs.Content value="billing" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">
							Download monthly invoices and review workspace seats.
						</p>
					</Tabs.Content>
					<Tabs.Content value="alerts" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">
							Choose when release notes and security advisories arrive.
						</p>
					</Tabs.Content>
				</Tabs.Root>
			</div>

			<div class="box gap-sm wfull">
				<div class="text-xs text-muted tt-u weight-600">Vertical ({verticalTab})</div>
				<Tabs.Root bind:value={verticalTab} orientation="vertical" class="wfull">
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="account" class="border mincurved bg-panel grow min0">
						<p class="text-body-sm text-secondary">
							Vertical list places triggers beside the panel and uses Up/Down arrows.
						</p>
					</Tabs.Content>
					<Tabs.Content value="billing" class="border mincurved bg-panel grow min0">
						<p class="text-body-sm text-secondary">
							Manage payment cards and billing contacts here.
						</p>
					</Tabs.Content>
					<Tabs.Content value="alerts" class="border mincurved bg-panel grow min0">
						<p class="text-body-sm text-secondary">
							Route security alerts to owners and release leads.
						</p>
					</Tabs.Content>
				</Tabs.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-and-shapes"
		demos={demos}
		title="Sizes & Shapes"
		description="Trigger height steps and corner shapes shown directly on Tabs.Trigger."
		align="top"
	>
		<div class="box gap-lg wfull width-lg">
			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Sizes</div>
				<Tabs.Root bind:value={sizeTab}>
					<Tabs.List>
						{#each TRIGGER_SIZES as size (size)}
							<Tabs.Trigger value={size} {size}>{size}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</Tabs.Root>
			</div>

			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Shapes</div>
				<Tabs.Root bind:value={shapeTab}>
					<Tabs.List>
						{#each CONTROL_SHAPES as shape (shape)}
							<Tabs.Trigger value={shape} {shape}>{shape}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</Tabs.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="activation-mode"
		demos={demos}
		title="Activation Mode"
		description="Focus a trigger and press ArrowRight: automatic switches panels immediately, while manual waits for Enter or Space."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-sm width-sm">
				<div class="text-xs text-muted tt-u weight-600">Automatic ({autoTab})</div>
				<Tabs.Root bind:value={autoTab} activationMode="automatic">
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="account" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Switches on arrow focus: Account.</p>
					</Tabs.Content>
					<Tabs.Content value="billing" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Switches on arrow focus: Billing.</p>
					</Tabs.Content>
					<Tabs.Content value="alerts" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Switches on arrow focus: Alerts.</p>
					</Tabs.Content>
				</Tabs.Root>
			</div>

			<div class="box gap-sm width-sm">
				<div class="text-xs text-muted tt-u weight-600">Manual ({manualTab})</div>
				<Tabs.Root bind:value={manualTab} activationMode="manual">
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="account" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Waits for Enter/Space: Account.</p>
					</Tabs.Content>
					<Tabs.Content value="billing" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Waits for Enter/Space: Billing.</p>
					</Tabs.Content>
					<Tabs.Content value="alerts" class="border mincurved bg-panel">
						<p class="text-body-sm text-secondary">Waits for Enter/Space: Alerts.</p>
					</Tabs.Content>
				</Tabs.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Disabling an individual tab trigger compared with disabling the whole tab list."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Single Trigger Disabled</div>
				<Tabs.Root value="account">
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing" disabled>Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
				</Tabs.Root>
			</div>

			<div class="box gap-sm">
				<div class="text-xs text-muted tt-u weight-600">Whole List Disabled</div>
				<Tabs.Root value="account" disabled>
					<Tabs.List>
						<Tabs.Trigger value="account">Account</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
						<Tabs.Trigger value="alerts">Alerts</Tabs.Trigger>
					</Tabs.List>
				</Tabs.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
