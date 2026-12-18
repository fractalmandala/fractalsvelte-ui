<script lang="ts">
	import { LinkPreview as BitsLinkPreview } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'link-preview'> {
		href: string;
		openDelay?: number;
		class?: string;
		children: Snippet;
		preview: Snippet;
	}

	let { href, openDelay = 400, class: className, children, preview, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('link-preview', rest, {
			surface: 'overlayed',
			shape: 'mincurved',
			pad: 'pad-md',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsLinkPreview.Root {openDelay}>
	<BitsLinkPreview.Trigger>
		{#snippet child({ props })}
			<!-- bits-ui forces role="button" on its trigger; a preview trigger is still a link. -->
			<!-- svelte-ignore a11y_no_redundant_roles -->
			<a {...props} {href} role="link" data-link-preview class={[s.textColor, className]}>
				{@render children()}
			</a>
		{/snippet}
	</BitsLinkPreview.Trigger>
	<BitsLinkPreview.Portal>
		<BitsLinkPreview.Content
			sideOffset={6}
			data-overlay="popover"
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['floating', s.surface, s.pad, s.textColor]}
		>
			{@render preview()}
		</BitsLinkPreview.Content>
	</BitsLinkPreview.Portal>
</BitsLinkPreview.Root>
