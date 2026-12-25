<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luBell,
		luFiles,
		luHouse,
		luInbox,
		luRocket,
		luSettings,
		luUser
	} from '@fractaldesign/icons/lucide';
	import {
		MobileNav,
		createMobileNavController,
		MOBILE_NAV_SIDES,
		type MobileNavSide
	} from '@fractaldesign/fractalsvelte-ui/mobile-nav';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/mobile-nav/api.md?raw';
	import comments from '../../../lib/components/mobile-nav/comments.md?raw';
	import demos from '../../../lib/components/mobile-nav/demos.md?raw';

	let basicActive = $state('home');
	let controllerActive = $state('files');
	let controllerLogs = $state<string[]>([]);
	let persistentActive = $state('inbox');
	let dismissible = $state(false);
	let blockedCount = $state(0);
	let persistentLogs = $state<string[]>([]);

	const navController = createMobileNavController<void, string>();

	function logController(entry: string) {
		controllerLogs = [entry, ...controllerLogs].slice(0, 8);
	}

	function logPersistent(entry: string) {
		persistentLogs = [entry, ...persistentLogs].slice(0, 8);
	}

	async function openWithController() {
		logController('Sheet opened imperatively');
		const outcome = await navController.open();
		logController(`Sheet settled — reason: ${outcome.reason}`);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Mobile Nav</h1>
	<p class="page-desc text-secondary">
		Hamburger navigation sheet built on the Bits dialog stack: edge-anchored panel, current-page
		links, an imperative controller and a dismissal guard.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Hamburger Sheet"
		description="Trigger opens the sheet, links update the bound activeId and close it on tap."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<MobileNav.Root bind:activeId={basicActive}>
				<MobileNav.Trigger />
				<MobileNav.Panel title="Menu" side="start">
					{#snippet header()}
						<span class="row ycenter gap-sm weight-600 text-primary">
							<Icon icon={luRocket} size={16} />
							Acme Studio
						</span>
					{/snippet}
					<MobileNav.Link value="home" label="Home" href="#home">
						{#snippet leading()}
							<Icon icon={luHouse} size={16} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link value="files" label="Files" href="#files" badge="9">
						{#snippet leading()}
							<Icon icon={luFiles} size={16} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link value="notifications" label="Notifications" href="#notifications">
						{#snippet leading()}
							<Icon icon={luBell} size={16} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link value="account" label="Account" href="#account">
						{#snippet leading()}
							<Icon icon={luUser} size={16} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link value="settings" label="Settings" href="#settings">
						{#snippet leading()}
							<Icon icon={luSettings} size={16} />
						{/snippet}
					</MobileNav.Link>
					{#snippet footer()}
						<span class="text-xs text-muted">Signed in as amrit</span>
					{/snippet}
				</MobileNav.Panel>
			</MobileNav.Root>
			<p class="text-xs font-mono text-secondary">activeId: {basicActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="placement"
		demos={demos}
		title="Edges & Size Axes"
		description="One sheet per edge. Width applies to the rails, height to the top and bottom bars."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-sm">
			{#each MOBILE_NAV_SIDES as edge (edge)}
				<MobileNav.Root>
					<MobileNav.Trigger label={'Open ' + edge + ' menu'}>side: {edge}</MobileNav.Trigger>
					<MobileNav.Panel
						side={edge}
						title={'Menu · ' + edge}
						width="width-xs"
						height="h-md"
						gap="gap-sm"
					>
						<MobileNav.Link value="home" label="Home" href="#mn-{edge}" current>
							{#snippet leading()}
								<Icon icon={luHouse} size={15} />
							{/snippet}
						</MobileNav.Link>
						<MobileNav.Link value="files" label="Files" href="#mn-files-{edge}">
							{#snippet leading()}
								<Icon icon={luFiles} size={15} />
							{/snippet}
						</MobileNav.Link>
						<MobileNav.Link value="settings" label="Settings" href="#mn-settings-{edge}" />
					</MobileNav.Panel>
				</MobileNav.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="controller"
		demos={demos}
		title="Imperative Controller"
		description="createMobileNavController() opens the sheet from code and resolves when it settles."
		logs={controllerLogs}
		align="top"
	>
		<div class="box gap-sm wfull min0">
			<MobileNav.Root controller={navController} bind:activeId={controllerActive}>
				<MobileNav.Panel title="Open from code" side="end" ariaLabel="Controller demo menu">
					<MobileNav.Link value="files" label="Files" href="#ctrl-files">
						{#snippet leading()}
							<Icon icon={luFiles} size={15} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link value="inbox" label="Inbox" href="#ctrl-inbox" badge="3">
						{#snippet leading()}
							<Icon icon={luInbox} size={15} />
						{/snippet}
					</MobileNav.Link>
					<MobileNav.Link
						value="logout"
						label="Sign out"
						onclick={() => logController('Sign out requested')}
					/>
				</MobileNav.Panel>
			</MobileNav.Root>
			<div class="row wrap ycenter gap-sm">
				<button
					type="button"
					class="btn primary h-bs mincurved px-md text-sm pointer focus-ring"
					onclick={openWithController}
				>
					Open sheet
				</button>
				<button
					type="button"
					class="btn outline h-bs mincurved px-md text-sm pointer focus-ring"
					onclick={() => navController.close(controllerActive)}
				>
					Close with return value
				</button>
			</div>
			<p class="text-xs font-mono text-secondary">activeId: {controllerActive}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="persistent"
		demos={demos}
		title="Dismissal Guard"
		description="With dismissible off, Escape and backdrop clicks are blocked and counted through onDismissAttempt."
		logs={persistentLogs}
		align="top"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm pointer">
				<input
					type="checkbox"
					bind:checked={dismissible}
					onchange={() => {
						blockedCount = 0;
					}}
				/>
				<span class="text-sm text-secondary">Allow Escape and backdrop click</span>
			</label>
		{/snippet}

		<MobileNav.Root
			bind:activeId={persistentActive}
			onOpenChange={(next) =>
				logPersistent(next ? 'Opened task menu' : 'Closed task menu')}
		>
			<MobileNav.Trigger variant="primary" iconOnly={false}>Open Unsaved Menu</MobileNav.Trigger>
			<MobileNav.Panel
				title="Finish the task first"
				side="bottom"
				height="h-lg"
				{dismissible}
				onDismissAttempt={(reason) => {
					blockedCount += 1;
					logPersistent('Blocked ' + reason + ' dismissal');
				}}
			>
				<MobileNav.Link value="inbox" label="Inbox" href="#persist-inbox" current>
					{#snippet leading()}
						<Icon icon={luInbox} size={15} />
					{/snippet}
				</MobileNav.Link>
				<MobileNav.Link value="archive" label="Archive" href="#persist-archive">
					{#snippet leading()}
						<Icon icon={luFiles} size={15} />
					{/snippet}
				</MobileNav.Link>
				{#snippet footer()}
					<div class="row ycenter gap-sm text-xs text-muted">
						{#if blockedCount > 0}
							Dismissal blocked {blockedCount}× — pick a destination or use the close button.
						{:else}
							Escape and backdrop clicks are {dismissible ? 'allowed' : 'blocked'} right now.
						{/if}
					</div>
				{/snippet}
			</MobileNav.Panel>
		</MobileNav.Root>
		<p class="text-xs font-mono text-secondary">activeId: {persistentActive}</p>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
