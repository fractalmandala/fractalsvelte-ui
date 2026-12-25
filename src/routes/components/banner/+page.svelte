<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowUpRight, luMegaphone, luRotateCcw } from '@fractaldesign/icons/lucide';
	import {
		BANNER_TONES,
		Banner,
		type BannerTone
	} from '@fractaldesign/fractalsvelte-ui/banner';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/banner/api.md?raw';
	import comments from '../../../lib/components/banner/comments.md?raw';
	import demos from '../../../lib/components/banner/demos.md?raw';

	const TONE_TITLES: Record<BannerTone, string> = {
		neutral: 'Workspace in read-only preview',
		info: 'New: shared workspaces are live',
		success: 'Import finished — 128 notes merged',
		warning: 'Storage at 82% of the plan quota',
		danger: 'Sync failed on two devices'
	};

	const STICKY_BODY = [
		'The strip above sits in this scroll region; scroll down and it stays with you while the body copy moves underneath it.',
		'Maintenance is planned for Saturday 02:00 to 04:00 UTC. Notes already saved locally are untouched and sync resumes right after the window.',
		'During the window the editor keeps working offline. Conflict resolution runs per note when the first sync lands, so nothing is overwritten silently.',
		'Subscription billing is unaffected by the maintenance window; renewals queue and post once the service is back.',
		'Team invites still deliver as email during the downtime, but the accept link only activates after sync resumes.',
		'This paragraph exists to give the region enough height to scroll. So does this one, and the next.',
		'When the strip is sticky it shares the z-channel of the shell header, which is why the family emits z-sticky alongside position.'
	];

	let open = $state(true);
	let logs = $state<string[]>([]);

	function log(entry: string) {
		logs = [entry, ...logs].slice(0, 5);
	}

	function restore() {
		open = true;
		log('restored');
	}
</script>

<header class="page-header">
	<h1 class="page-title">Banner</h1>
	<p class="page-desc text-secondary">
		The full-width announcement strip: page-level and section-level notices that span the layout,
		carry a tone, optionally pin to the top, and stay until dismissed — distinct from the inline
		`alert` block and the floating `toast`.
	</p>
</header>

<article class="page-content">
	{#snippet flagTag()}
		<span class="px-sm py-xs mincurved bg-theme text-inverse text-xs weight-600 tt-u">beta</span>
	{/snippet}

	<PreviewStage
		demo="basic"
		demos={demos}
		title="Plain Strip"
		description="Media, a titled content column, default info tone and modern shape — the minimal page-level notice."
		align="top"
	>
		<Banner.Root>
			<Banner.Media />
			<Banner.Content title="Scheduled maintenance">
				<span>Saturday 02:00–04:00 UTC. Local saving keeps working; sync resumes after.</span>
			</Banner.Content>
		</Banner.Root>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="All Five Tones"
		description="The closed tone vocabulary: neutral rides the panel surface, the four semantic tones fill with an inverse foreground, each with its mapped glyph."
		align="top"
	>
		<div class="box gap-sm wfull min0">
			{#each BANNER_TONES as tone (tone)}
				<Banner.Root {tone} size="sm">
					<Banner.Media />
					<Banner.Content title={TONE_TITLES[tone]} />
				</Banner.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="dismissible"
		demos={demos}
		title="Dismissable Strip"
		description="The built-in close button or Escape (focus inside the strip) flips the bindable open state; every write lands in the event log."
		align="top"
		logs={logs}
	>
		<div class="box gap-md wfull min0">
			<Banner.Root
				tone="warning"
				dismissible
				bind:open={open}
				onOpenChange={(next) => log(`open → ${next}`)}
			>
				<Banner.Media />
				<Banner.Content title="Storage is almost full">
					<span>Free up space or raise the plan quota before the next import.</span>
				</Banner.Content>
				<Banner.Actions>
					<button
						type="button"
						class="row ycenter gap-xs px-sm py-xs round bg-button border text-sm weight-500 pointer focus-ring"
						onclick={() => log('opened storage settings')}
					>
						Manage storage
					</button>
				</Banner.Actions>
			</Banner.Root>
			{#if !open}
				<button
					type="button"
					class="row ycenter gap-xs px-sm py-xs mincurved bg-panel border text-sm text-secondary pointer focus-ring wmin-sm"
					onclick={restore}
				>
					<Icon icon={luRotateCcw} size={14} />
					Restore banner
				</button>
			{/if}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sticky"
		demos={demos}
		title="Sticky Page-Top Strip"
		description="A sticky neutral strip heads a scroll region with long body copy, showing the z-sticky channel keeping it above the content it scrolls over."
		align="top"
		stageHeight="sm"
	>
		<div class="box gap-md wfull min0">
			<Banner.Root tone="neutral" sticky size="sm">
				<Banner.Media icon={luMegaphone} />
				<Banner.Content title="Maintenance Saturday 02:00–04:00 UTC" />
				<Banner.Actions>
					<a
						href="/components/banner"
						class="row ycenter gap-xs link text-sm underline"
					>
						Read the runbook
						<Icon icon={luArrowUpRight} size={13} />
					</a>
				</Banner.Actions>
			</Banner.Root>
			{#each STICKY_BODY as paragraph, index (index)}
				<p class="text-secondary">{paragraph}</p>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="actions"
		demos={demos}
		title="Action Row"
		description="Success tone at large density; the actions column wraps as one block and carries a themed primary next to a quiet link."
		align="top"
	>
		<Banner.Root tone="success" size="lg">
			<Banner.Media />
			<Banner.Content title="Import finished">
				<span>128 notes merged, 3 skipped as duplicates.</span>
			</Banner.Content>
			<Banner.Actions>
				<button
					type="button"
					class="row ycenter gap-xs px-sm py-xs round bg-theme text-inverse text-sm weight-500 pointer focus-ring"
					onclick={() => log('opened the import report')}
				>
					View report
				</button>
				<button
					type="button"
					class="bare text-sm underline text-inverse pointer focus-ring"
					onclick={() => log('ignored for now')}
				>
					Not now
				</button>
			</Banner.Actions>
		</Banner.Root>
	</PreviewStage>

	<PreviewStage
		demo="custom-media"
		demos={demos}
		title="Custom Leading And Glyph"
		description="The leading slot replaces the glyph column's lead position with a tag, while Media keeps a custom icon and a tone override for the glyph only."
		align="top"
	>
		<Banner.Root tone="neutral" leading={flagTag}>
			<Banner.Media icon={luMegaphone} tone="info" />
			<Banner.Content title="Shared workspaces are in beta">
				<span>Invite a teammate to co-edit; the beta flag is the leading slot, the glyph override is on Media.</span>
			</Banner.Content>
		</Banner.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
