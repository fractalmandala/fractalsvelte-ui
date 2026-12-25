<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCopy, luReply, luSmile } from '@fractaldesign/icons/lucide';
	import {
		CHAT_STATUSES,
		CHAT_SURFACES,
		ChatBubble
	} from '@fractaldesign/fractalsvelte-ui/chat-bubble';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/chat-bubble/api.md?raw';
	import comments from '../../../lib/components/chat-bubble/comments.md?raw';
	import demos from '../../../lib/components/chat-bubble/demos.md?raw';
</script>

{#snippet avatarAmrit()}
	<ChatBubble.Avatar name="Amrit" initials="A" size="h-lg" />
{/snippet}

{#snippet avatarRhea()}
	<ChatBubble.Avatar name="Rhea Kapoor" size="h-lg" />
{/snippet}

{#snippet bubbleActions()}
	<ChatBubble.Actions>
		<Button.Root variant="ghost" size="h-sm" iconOnly aria-label="Copy message">
			<Icon icon={luCopy} size={14} />
		</Button.Root>
		<Button.Root variant="ghost" size="h-sm" iconOnly aria-label="Reply">
			<Icon icon={luReply} size={14} />
		</Button.Root>
		<Button.Root variant="ghost" size="h-sm" iconOnly aria-label="React">
			<Icon icon={luSmile} size={14} />
		</Button.Root>
	</ChatBubble.Actions>
{/snippet}

<header class="page-header">
	<h1 class="page-title">Chat Bubble</h1>
	<p class="page-desc text-secondary">
		Message bubble for a conversation surface: avatar, sender, body, delivery meta and actions,
		flipped by side.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="sides"
		demos={demos}
		title="Sides"
		description="Other-side and own-side bubbles, each with an avatar, sender name and timestamp."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ChatBubble.Root side="other" avatar={avatarRhea}>
				<ChatBubble.Name name="Rhea Kapoor" />
				<ChatBubble.Body text="The keyframe sheet landed — can you check the easing on the second pass?" />
				<ChatBubble.Meta time="09:41" />
			</ChatBubble.Root>
			<ChatBubble.Root side="own" surface="button" avatar={avatarAmrit}>
				<ChatBubble.Name name="Amrit" />
				<ChatBubble.Body text="Looking now. The second pass should ride the snappy spring, not the gentle one." />
				<ChatBubble.Meta time="09:43" status="read" />
			</ChatBubble.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surfaces"
		demos={demos}
		title="Surfaces"
		description="Every bubble surface rung, each carrying its own ink."
		align="top"
	>
		<div class="box gap-sm wfull measure-lg">
			{#each CHAT_SURFACES as surface (surface)}
				<ChatBubble.Root {surface}>
					<ChatBubble.Body text="{surface} bubble surface" />
				</ChatBubble.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="status"
		demos={demos}
		title="Delivery status"
		description="The sending, sent, delivered and read ladder with its status glyphs."
		align="top"
	>
		<div class="box gap-sm wfull measure-lg">
			{#each CHAT_STATUSES as status, index (status)}
				<ChatBubble.Root side={index % 2 === 0 ? 'own' : 'other'}>
					<ChatBubble.Body text="Message with status {status}" />
					<ChatBubble.Meta time="09:4{index}" {status} />
				</ChatBubble.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="actions"
		demos={demos}
		title="Actions"
		description="Copy, reply and react controls grouped under the bubble."
		align="top"
	>
		<div class="box gap-sm wfull measure-lg">
			<ChatBubble.Root side="other" avatar={avatarRhea}>
				<ChatBubble.Name name="Rhea Kapoor" />
				<ChatBubble.Body text="Drop the export when the render is green and I will review it." />
				<ChatBubble.Meta time="09:47" />
				{@render bubbleActions()}
			</ChatBubble.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tail"
		demos={demos}
		title="Tail"
		description="The plain-corner stand-in for a speech tail, against the rounded default."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ChatBubble.Root side="other">
				<ChatBubble.Body text="Rounded corners: the family default shape." />
				<ChatBubble.Meta time="10:02" status="delivered" />
			</ChatBubble.Root>
			<ChatBubble.Root side="own" surface="button" tail>
				<ChatBubble.Body text="Square corners: what tail renders today." />
				<ChatBubble.Meta time="10:03" status="read" />
			</ChatBubble.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
