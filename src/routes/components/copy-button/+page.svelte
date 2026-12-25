<script lang="ts">
	import { CopyButton } from '@fractaldesign/fractalsvelte-ui/copy-button';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/copy-button/api.md?raw';
	import comments from '../../../lib/components/copy-button/comments.md?raw';
	import demos from '../../../lib/components/copy-button/demos.md?raw';

	let lastCopied = $state('nothing yet');
	let logs = $state<string[]>([]);

	const SNIPPET = 'pnpm add @fractaldesign/fractalsvelte-ui';

	function logCopy(value: string): void {
		logs = [`copied: ${value}`, ...logs].slice(0, 5);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Copy Button</h1>
	<p class="page-desc text-secondary">
		Clipboard writes with a fallback path, a reverting confirmation state and live announcements.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="icon-only"
		demos={demos}
		title="Icon Only"
		description="Square buttons morph to a check while copied; the getter payload tracks live state."
	>
		<div class="row wrap ycenter gap-md">
			<CopyButton.Root text={SNIPPET} label="Copy install command" onCopy={(v) => (lastCopied = v)} />
			<CopyButton.Root
				text={() => `at ${new Date().toLocaleTimeString()}`}
				label="Copy timestamp"
				variant="outline"
				onCopy={(v) => (lastCopied = v)}
			/>
			<CopyButton.Root text="" label="Copy empty" size="h-md" variant="ghost" />
			<span class="text-xs font-mono text-secondary">last: {lastCopied || 'empty string'}</span>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="with-label"
		demos={demos}
		title="With Label"
		description="Children content flips to the copied label, then reverts after one second."
	>
		<div class="row wrap ycenter gap-md">
			<CopyButton.Root text="fractalstyler" copiedLabel="Copied!" timeout={1000}>
				<span>Copy token name</span>
			</CopyButton.Root>
			<CopyButton.Root
				text="data-demo"
				variant="primary"
				size="h-md"
				shape="round"
				copiedLabel="Done"
			>
				<span>Copy attribute</span>
			</CopyButton.Root>
			<CopyButton.Root text="blocked" label="Never copies" onclick={(e) => e.preventDefault()}>
				<span>Prevented onclick</span>
			</CopyButton.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="feedback-log"
		demos={demos}
		title="Copy Events"
		description="onCopy fires once per successful write and fills the log below."
		align="top"
		logs={logs}
	>
		<div class="box gap-sm wfull measure-md">
			<div class="row wrap ycenter gap-sm">
				<CopyButton.Root text="gap-bs" size="h-sm" onCopy={logCopy}>
					<span class="font-mono">gap-bs</span>
				</CopyButton.Root>
				<CopyButton.Root text="pad-md" size="h-sm" onCopy={logCopy}>
					<span class="font-mono">pad-md</span>
				</CopyButton.Root>
				<CopyButton.Root text="measure-md" size="h-sm" onCopy={logCopy}>
					<span class="font-mono">measure-md</span>
				</CopyButton.Root>
			</div>
			<p class="text-xs text-muted">
				Each press copies the class token shown on the button.
			</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
