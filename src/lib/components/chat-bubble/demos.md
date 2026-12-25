# Chat Bubble Demos

- `sides` — Own and other bubbles, each with an avatar, name and timestamp.

```svelte
<script>
	import { ChatBubble } from '@fractaldesign/fractalsvelte-ui/chat-bubble';
</script>

{#snippet avatar()}
	<ChatBubble.Avatar name="Rhea Kapoor" size="h-lg" />
{/snippet}

<ChatBubble.Root side="other" avatar={avatar}>
	<ChatBubble.Name name="Rhea Kapoor" />
	<ChatBubble.Body text="Can you check the easing on the second pass?" />
	<ChatBubble.Meta time="09:41" />
</ChatBubble.Root>

<ChatBubble.Root side="own" surface="button">
	<ChatBubble.Name name="Amrit" />
	<ChatBubble.Body text="Looking now." />
	<ChatBubble.Meta time="09:43" status="read" />
</ChatBubble.Root>
```

- `surfaces` — Every bubble surface: panel, button, surface, theme, outlined and glass.

```svelte
<script>
	import { ChatBubble } from '@fractaldesign/fractalsvelte-ui/chat-bubble';
</script>

<ChatBubble.Root surface="panel"><ChatBubble.Body text="panel bubble surface" /></ChatBubble.Root>
<ChatBubble.Root surface="button"><ChatBubble.Body text="button bubble surface" /></ChatBubble.Root>
<ChatBubble.Root surface="surface"><ChatBubble.Body text="surface bubble surface" /></ChatBubble.Root>
<ChatBubble.Root surface="theme"><ChatBubble.Body text="theme bubble surface" /></ChatBubble.Root>
<ChatBubble.Root surface="outlined"><ChatBubble.Body text="outlined bubble surface" /></ChatBubble.Root>
<ChatBubble.Root surface="glass"><ChatBubble.Body text="glass bubble surface" /></ChatBubble.Root>
```

- `status` — The delivery ladder from sending through read, with the status glyph.

```svelte
<script>
	import { ChatBubble } from '@fractaldesign/fractalsvelte-ui/chat-bubble';
</script>

<ChatBubble.Root side="own"><ChatBubble.Body text="Message with status sending" /><ChatBubble.Meta time="09:40" status="sending" /></ChatBubble.Root>
<ChatBubble.Root><ChatBubble.Body text="Message with status sent" /><ChatBubble.Meta time="09:41" status="sent" /></ChatBubble.Root>
<ChatBubble.Root side="own"><ChatBubble.Body text="Message with status delivered" /><ChatBubble.Meta time="09:42" status="delivered" /></ChatBubble.Root>
<ChatBubble.Root><ChatBubble.Body text="Message with status read" /><ChatBubble.Meta time="09:43" status="read" /></ChatBubble.Root>
```

- `actions` — Action row under a bubble for copy, reply and react controls.

```svelte
<script>
	import { ChatBubble } from '@fractaldesign/fractalsvelte-ui/chat-bubble';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<ChatBubble.Root side="other">
	<ChatBubble.Name name="Rhea Kapoor" />
	<ChatBubble.Body text="Drop the export when the render is green." />
	<ChatBubble.Meta time="09:47" />
	<ChatBubble.Actions>
		<Button.Root variant="ghost" size="h-sm">Copy</Button.Root>
		<Button.Root variant="ghost" size="h-sm">Reply</Button.Root>
	</ChatBubble.Actions>
</ChatBubble.Root>
```

- `tail` — The plain-corner stand-in for a speech tail, next to the rounded default.

```svelte
<script>
	import { ChatBubble } from '@fractaldesign/fractalsvelte-ui/chat-bubble';
</script>

<ChatBubble.Root side="other">
	<ChatBubble.Body text="Rounded corners: the family default shape." />
	<ChatBubble.Meta time="10:02" status="delivered" />
</ChatBubble.Root>
<ChatBubble.Root side="own" surface="button" tail>
	<ChatBubble.Body text="Square corners: what tail renders today." />
	<ChatBubble.Meta time="10:03" status="read" />
</ChatBubble.Root>
```
