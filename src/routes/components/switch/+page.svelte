<script lang="ts">
	import { Label } from '@fractaldesign/fractalsvelte-ui/label';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/switch/api.md?raw';
	import comments from '../../../lib/components/switch/comments.md?raw';
	import demos from '../../../lib/components/switch/demos.md?raw';

	const uid = $props.id();
	let offSwitch = $state(false);
	let onSwitch = $state(true);

	let releaseAlerts = $state(true);
	let securityAdvisories = $state(true);
	let weeklyDigest = $state(false);
</script>

<header class="page-header">
	<h1 class="page-title">Switch</h1>
	<p class="page-desc text-secondary">
		Instant two-state toggle switch for binary preferences and settings.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="states"
		demos={demos}
		title="States"
		description="Interactive off and on switches alongside disabled off and disabled on states."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			<div class="row ycenter gap-sm">
				<Switch.Root id={`${uid}-off`} bind:checked={offSwitch} />
				<Label.Root for={`${uid}-off`} textSize="text-md">Off ({offSwitch ? 'On' : 'Off'})</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Switch.Root id={`${uid}-on`} bind:checked={onSwitch} />
				<Label.Root for={`${uid}-on`} textSize="text-md">On ({onSwitch ? 'On' : 'Off'})</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Switch.Root id={`${uid}-dis-off`} disabled />
				<Label.Root for={`${uid}-dis-off`} textSize="text-md" textColor="text-muted">
					Disabled off
				</Label.Root>
			</div>

			<div class="row ycenter gap-sm">
				<Switch.Root id={`${uid}-dis-on`} checked disabled />
				<Label.Root for={`${uid}-dis-on`} textSize="text-md" textColor="text-muted">
					Disabled on
				</Label.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="settings-list"
		demos={demos}
		title="Settings List"
		description="Switches aligned cleanly inside settings rows with live state indicators."
		align="top"
	>
		<div class="box gap-sm width-md">
			<div class="row wrap xbetween ycenter gap-sm pad-sm mincurved border bg-panel">
				<div class="box min0">
					<Label.Root for={`${uid}-release`} textSize="text-md">Release alerts</Label.Root>
					<span class="text-xs text-secondary">Notify when a new package version ships.</span>
				</div>
				<div class="row ycenter gap-sm shrink-0">
					<span
						class="px-sm py-xs round text-xs weight-500"
						data-tone={releaseAlerts ? 'success' : 'neutral'}
					>
						{releaseAlerts ? 'On' : 'Off'}
					</span>
					<Switch.Root id={`${uid}-release`} bind:checked={releaseAlerts} />
				</div>
			</div>

			<div class="row wrap xbetween ycenter gap-sm pad-sm mincurved border bg-panel">
				<div class="box min0">
					<Label.Root for={`${uid}-security`} textSize="text-md">Security advisories</Label.Root>
					<span class="text-xs text-secondary">Critical vulnerability patches only.</span>
				</div>
				<div class="row ycenter gap-sm shrink-0">
					<span
						class="px-sm py-xs round text-xs weight-500"
						data-tone={securityAdvisories ? 'success' : 'neutral'}
					>
						{securityAdvisories ? 'On' : 'Off'}
					</span>
					<Switch.Root id={`${uid}-security`} bind:checked={securityAdvisories} />
				</div>
			</div>

			<div class="row wrap xbetween ycenter gap-sm pad-sm mincurved border bg-panel">
				<div class="box min0">
					<Label.Root for={`${uid}-digest`} textSize="text-md">Weekly digest</Label.Root>
					<span class="text-xs text-secondary">Summary every Monday morning.</span>
				</div>
				<div class="row ycenter gap-sm shrink-0">
					<span
						class="px-sm py-xs round text-xs weight-500"
						data-tone={weeklyDigest ? 'success' : 'neutral'}
					>
						{weeklyDigest ? 'On' : 'Off'}
					</span>
					<Switch.Root id={`${uid}-digest`} bind:checked={weeklyDigest} />
				</div>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
