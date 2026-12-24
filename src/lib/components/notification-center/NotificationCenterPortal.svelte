<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover } from '../popover/index.js';

	export interface NotificationCenterPortalProps {
		to?: HTMLElement | string;
		disabled?: boolean;
		children?: Snippet;
	}

	let { to, disabled = false, children }: NotificationCenterPortalProps = $props();
</script>

<Popover.Portal {to} {disabled}>
	{@render children?.()}
</Popover.Portal>
