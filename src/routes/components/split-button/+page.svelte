<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luCopy,
		luDownload,
		luPrinter,
		luSave,
		luSend,
		luSettings,
		luTrash2,
		luUpload
	} from '@fractaldesign/icons/lucide';
	import { SplitButton } from '@fractaldesign/fractalsvelte-ui/split-button';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/split-button/api.md?raw';
	import comments from '../../../lib/components/split-button/comments.md?raw';
	import demos from '../../../lib/components/split-button/demos.md?raw';

	let lastAction = $state('Idle');
	let exported = $state('Nothing yet');
</script>

<header class="page-header">
	<h1 class="page-title">Split Button</h1>
	<p class="page-desc text-secondary">
		One primary action fused with a chevron disclosure that opens a shared menu surface.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic-save"
		demos={demos}
		title="Basic Save"
		description="The left half runs the main action; the right half opens save variants."
	>
		<div class="row ycenter gap-md">
			<SplitButton.Root>
				<SplitButton.Action onclick={() => (lastAction = 'Saved draft')}>
					<Icon icon={luSave} size={15} />
					<span>Save</span>
				</SplitButton.Action>
				<SplitButton.Trigger label="More save options" />
				<SplitButton.Portal>
					<SplitButton.Content align="end">
						<SplitButton.Item onSelect={() => (lastAction = 'Saved as copy')}>
							<Icon icon={luCopy} size={15} />
							<span>Save a copy</span>
						</SplitButton.Item>
						<SplitButton.Item onSelect={() => (lastAction = 'Uploaded')}>
							<Icon icon={luUpload} size={15} />
							<span>Upload version</span>
						</SplitButton.Item>
						<SplitButton.Item onSelect={() => (lastAction = 'Published')}>
							<Icon icon={luSend} size={15} />
							<span>Publish</span>
						</SplitButton.Item>
					</SplitButton.Content>
				</SplitButton.Portal>
			</SplitButton.Root>
			<span class="text-xs font-mono text-secondary">last: {lastAction}</span>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="visual-axes"
		demos={demos}
		title="Variants, Tones & Sizes"
		description="The root visual props apply to both halves; per-half overrides still work."
		align="top"
	>
		<div class="box gap-md xleft">
			<div class="row wrap ycenter gap-md">
				<SplitButton.Root variant="secondary">
					<SplitButton.Action onclick={() => (exported = 'secondary')}>Export</SplitButton.Action>
					<SplitButton.Trigger label="Export options" />
					<SplitButton.Portal>
						<SplitButton.Content align="end">
							<SplitButton.Item onSelect={() => (exported = 'PDF')}>
								<Icon icon={luPrinter} size={15} />
								<span>To PDF</span>
							</SplitButton.Item>
							<SplitButton.Item onSelect={() => (exported = 'Archive')}>
								<Icon icon={luDownload} size={15} />
								<span>Download archive</span>
							</SplitButton.Item>
						</SplitButton.Content>
					</SplitButton.Portal>
				</SplitButton.Root>
				<SplitButton.Root variant="outline" size="h-md">
					<SplitButton.Action onclick={() => (exported = 'outline')}>Share</SplitButton.Action>
					<SplitButton.Trigger label="Share options" />
					<SplitButton.Portal>
						<SplitButton.Content align="end">
							<SplitButton.Item onSelect={() => (exported = 'Link copied')}>
								<Icon icon={luCopy} size={15} />
								<span>Copy link</span>
							</SplitButton.Item>
							<SplitButton.Item onSelect={() => (exported = 'Sent')}>
								<Icon icon={luSend} size={15} />
								<span>Send invite</span>
							</SplitButton.Item>
						</SplitButton.Content>
					</SplitButton.Portal>
				</SplitButton.Root>
				<SplitButton.Root tone="danger" size="h-bs">
					<SplitButton.Action onclick={() => (exported = 'danger')}>Remove</SplitButton.Action>
					<SplitButton.Trigger label="Removal options" />
					<SplitButton.Portal>
						<SplitButton.Content align="end">
							<SplitButton.Item onSelect={() => (exported = 'Draft deleted')}>
								<Icon icon={luTrash2} size={15} />
								<span>Delete draft</span>
							</SplitButton.Item>
							<SplitButton.Item onSelect={() => (exported = 'Fork deleted')}>
								<Icon icon={luTrash2} size={15} />
								<span>Delete fork</span>
							</SplitButton.Item>
						</SplitButton.Content>
					</SplitButton.Portal>
				</SplitButton.Root>
			</div>
			<span class="text-xs font-mono text-secondary">result: {exported}</span>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grouped-menu"
		demos={demos}
		title="Grouped Menu"
		description="Headings, separators and a danger item inside the disclosure surface."
	>
		<div class="row ycenter gap-md">
			<SplitButton.Root variant="ghost" shape="round">
				<SplitButton.Action onclick={() => (lastAction = 'Opened document')}>
					Open
				</SplitButton.Action>
				<SplitButton.Trigger label="Document actions" />
				<SplitButton.Portal>
					<SplitButton.Content align="end" width="width-sm">
						<SplitButton.Group>
							<SplitButton.GroupHeading>Document</SplitButton.GroupHeading>
							<SplitButton.Item onSelect={() => (lastAction = 'Renamed')}>
								<Icon icon={luSave} size={15} />
								<span>Rename &amp; save</span>
							</SplitButton.Item>
							<SplitButton.Item onSelect={() => (lastAction = 'Preferences')}>
								<Icon icon={luSettings} size={15} />
								<span>Preferences</span>
							</SplitButton.Item>
						</SplitButton.Group>
						<SplitButton.Separator />
						<SplitButton.Group>
							<SplitButton.GroupHeading>Danger zone</SplitButton.GroupHeading>
							<SplitButton.Item tone="danger" onSelect={() => (lastAction = 'Archived')}>
								<Icon icon={luTrash2} size={15} />
								<span>Archive project</span>
							</SplitButton.Item>
						</SplitButton.Group>
					</SplitButton.Content>
				</SplitButton.Portal>
			</SplitButton.Root>
			<span class="text-xs font-mono text-secondary">last: {lastAction}</span>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
