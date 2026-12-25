<script lang="ts">
	import { Waveform } from '@fractaldesign/fractalsvelte-ui/waveform';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { TONES, type Tone } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/waveform/api.md?raw';
	import comments from '../../../lib/components/waveform/comments.md?raw';
	import demos from '../../../lib/components/waveform/demos.md?raw';

	let seekPos = $state(35);
	const TONE_LIST: Tone[] = [...TONES];
</script>

<header class="page-header">
	<h1 class="page-title">Waveform</h1>
	<p class="page-desc text-secondary">
		Amplitude bars on the `h-*` rungs, with the restored `anim-stretch` live pulse.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="static"
		demos={demos}
		title="Static"
		description="An amplitude array rendered as bottom-aligned bars quantised to the height rungs."
		align="top"
	>
		<div class="box gap-md wfull clamp-xl">
			<Waveform.Root interactive={false} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="live"
		demos={demos}
		title="Live"
		description="Equal bars pulsing with anim-stretch, each phased by its own --i index."
		align="top"
	>
		<div class="box gap-md wfull clamp-xl">
			<Waveform.Root mode="live" anim="stretch" bars={28} interactive={false} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="seek"
		demos={demos}
		title="Seek"
		description="An interactive waveform with a bindable playhead, colour split, and time readout."
		align="top"
	>
		{#snippet controls()}
			<div class="row xcenter gap-md">
				<Button.Root onclick={() => (seekPos = Math.max(0, seekPos - 10))}>Back</Button.Root>
				<Button.Root variant="outline" onclick={() => (seekPos = Math.min(100, seekPos + 10))}>
					Forward
				</Button.Root>
				<span class="text-xs text-muted tabular-nums">{seekPos}%</span>
			</div>
		{/snippet}
		<div class="box gap-md wfull clamp-xl">
			<Waveform.Root bind:progress={seekPos} duration={214} size="h-xl">
				<Waveform.Bars size="h-xl" />
				<Waveform.Time layout="both" />
			</Waveform.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones And Shapes"
		description="The same peaks rendered across tones and bar shapes."
		align="top"
	>
		<div class="box gap-md wfull clamp-xl">
			{#each TONE_LIST as tone (tone)}
				<div class="box gap-xs wfull">
					<Waveform.Root {tone} interactive={false} barWidth={5} size="h-md" />
					<span class="text-xs text-muted">{tone}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
