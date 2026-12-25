<script lang="ts">
	import { Kbd } from '@fractaldesign/fractalsvelte-ui/kbd';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/kbd/api.md?raw';
	import comments from '../../../lib/components/kbd/comments.md?raw';
	import demos from '../../../lib/components/kbd/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Kbd</h1>
	<p class="page-desc text-secondary">Keyboard shortcut keycap for menus, tooltips, and command bars.</p>
</header>

<article class="page-content">
	<PreviewStage demo="shortcuts" demos={demos} title="Shortcuts" description="Modifier combinations and standalone keys." align="top">
		<div class="row wrap xcenter ycenter gap-md">
			<span class="row ycenter gap-xs"><Kbd.Root>⌘</Kbd.Root><Kbd.Root>K</Kbd.Root></span>
			<span class="row ycenter gap-xs"><Kbd.Root>⇧</Kbd.Root><Kbd.Root>⌘</Kbd.Root><Kbd.Root>P</Kbd.Root></span>
			<Kbd.Root>Esc</Kbd.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Keycap height rungs." align="top">
		<div class="row wrap xcenter ycenter gap-md">
			<Kbd.Root size="h-xs">⌘1</Kbd.Root>
			<Kbd.Root size="h-sm">⌘2</Kbd.Root>
			<Kbd.Root size="h-md" textSize="text-sm">⌘3</Kbd.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
