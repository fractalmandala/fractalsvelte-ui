<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luCalendar,
		luFileText,
		luSettings,
		luSmile,
		luSparkles,
		luTerminal,
		luUser
	} from '@fractaldesign/icons/lucide';
	import { Command } from '@fractaldesign/fractalsvelte-ui/command';
	import { Dialog } from '@fractaldesign/fractalsvelte-ui/dialog';
	import { INLINE_SURFACES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/command/api.md?raw';
	import comments from '../../../lib/components/command/comments.md?raw';
	import demos from '../../../lib/components/command/demos.md?raw';

	let paletteQuery = $state('');
	let lastCommand = $state('None executed');
	let dialogOpen = $state(false);
	let emptyDemoQuery = $state('');

	function runCommand(label: string) {
		lastCommand = label;
	}
</script>

<header class="page-header">
	<h1 class="page-title">Command</h1>
	<p class="page-desc text-secondary">
		Fuzzy-filterable command menu with keyboard arrow navigation, auto-hiding groups, and
		shortcut support.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="palette"
		demos={demos}
		title="Command Palette"
		description="Type to filter suggestions across Actions and Navigation groups cleanly."
		align="top"
	>
		<div class="box gap-md xcenter wfull">
			<Command.Root label="Workspace Commands">
				<Command.Input bind:value={paletteQuery} placeholder="Type a command or search..." />
				<Command.List>
					<Command.Viewport>
						<Command.Empty>No matching commands found.</Command.Empty>
						<Command.Group value="suggestions">
							<Command.GroupHeading>Suggestions</Command.GroupHeading>
							<Command.GroupItems>
								<Command.Item
									value="New Component"
									keywords={['create', 'scaffold']}
									onSelect={() => runCommand('New Component')}
								>
									<Icon icon={luSparkles} size={15} />
									<span>New Component</span>
								</Command.Item>
								<Command.Item
									value="Calendar Events"
									keywords={['schedule', 'date']}
									onSelect={() => runCommand('Calendar Events')}
								>
									<Icon icon={luCalendar} size={15} />
									<span>Calendar Events</span>
								</Command.Item>
								<Command.Item
									value="Emoji Picker"
									keywords={['icon', 'symbol']}
									onSelect={() => runCommand('Emoji Picker')}
								>
									<Icon icon={luSmile} size={15} />
									<span>Emoji Picker</span>
								</Command.Item>
							</Command.GroupItems>
						</Command.Group>
						<Command.Separator />
						<Command.Group value="settings">
							<Command.GroupHeading>Settings</Command.GroupHeading>
							<Command.GroupItems>
								<Command.Item
									value="Profile"
									keywords={['account', 'user']}
									onSelect={() => runCommand('Profile')}
								>
									<Icon icon={luUser} size={15} />
									<span>Profile</span>
								</Command.Item>
								<Command.Item
									value="Settings"
									keywords={['preferences', 'config']}
									onSelect={() => runCommand('Settings')}
								>
									<Icon icon={luSettings} size={15} />
									<span>Settings</span>
								</Command.Item>
							</Command.GroupItems>
						</Command.Group>
					</Command.Viewport>
				</Command.List>
			</Command.Root>

			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>Last executed:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastCommand}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="dialog-palette"
		demos={demos}
		title="Command Dialog"
		description="Command.Root embedded directly inside Dialog.Content for modal launcher overlays."
		align="top"
	>
		<Dialog.Root bind:open={dialogOpen}>
			<Dialog.Trigger variant="primary">Open Command Dialog</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content pad="pad-xs" width="width-md">
					<Command.Root surface="vacant" width="width-full" label="Quick Launcher">
						<Command.Input autofocus placeholder="Search actions or docs..." />
						<Command.List>
							<Command.Viewport>
								<Command.Empty>Nothing matches your query.</Command.Empty>
								<Command.Group value="quick">
									<Command.GroupHeading>Quick Actions</Command.GroupHeading>
									<Command.GroupItems>
										<Command.Item
											onSelect={() => {
												runCommand('Run Gate Check');
												dialogOpen = false;
											}}
										>
											<Icon icon={luTerminal} size={15} />
											<span>Run Gate Check</span>
										</Command.Item>
										<Command.Item
											onSelect={() => {
												runCommand('Inspect Tokens');
												dialogOpen = false;
											}}
										>
											<Icon icon={luFileText} size={15} />
											<span>Inspect Tokens</span>
										</Command.Item>
									</Command.GroupItems>
								</Command.Group>
							</Command.Viewport>
						</Command.List>
					</Command.Root>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</PreviewStage>

	<PreviewStage
		demo="groups-and-empty"
		demos={demos}
		title="Group Auto-Hide & Empty State"
		description="Groups with zero matching items automatically hide while Command.Empty renders cleanly."
		align="top"
	>
		<Command.Root width="width-md" label="Filterable Registry">
			<Command.Input
				bind:value={emptyDemoQuery}
				placeholder="Try 'alpha' or 'xyz-none'..."
			/>
			<Command.List>
				<Command.Viewport>
					<Command.Empty>Zero matching registry entries.</Command.Empty>
					<Command.Group value="core">
						<Command.GroupHeading>Core Modules</Command.GroupHeading>
						<Command.GroupItems>
							<Command.Item value="Alpha Core" onSelect={() => runCommand('Alpha Core')}>
								Alpha Core
							</Command.Item>
							<Command.Item value="Beta Tokens" onSelect={() => runCommand('Beta Tokens')}>
								Beta Tokens
							</Command.Item>
						</Command.GroupItems>
					</Command.Group>
					<Command.Group value="extras">
						<Command.GroupHeading>Extensions</Command.GroupHeading>
						<Command.GroupItems>
							<Command.Item value="Gamma Icons" onSelect={() => runCommand('Gamma Icons')}>
								Gamma Icons
							</Command.Item>
						</Command.GroupItems>
					</Command.Group>
				</Command.Viewport>
			</Command.List>
		</Command.Root>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="All five Fractalstyler inline surface recipes applied to Command.Root."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-md wfull">
			{#each INLINE_SURFACES as surface (surface)}
				<Command.Root {surface} width="width-xs" label="Surface {surface}">
					<Command.Input placeholder="{surface}..." />
					<Command.List>
						<Command.Viewport>
							<Command.Group value={surface}>
								<Command.GroupHeading>Surface: {surface}</Command.GroupHeading>
								<Command.GroupItems>
									<Command.Item>Primary Action</Command.Item>
									<Command.Item>Secondary Action</Command.Item>
								</Command.GroupItems>
							</Command.Group>
						</Command.Viewport>
					</Command.List>
				</Command.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
