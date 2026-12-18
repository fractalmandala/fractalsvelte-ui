<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover as BitsPopover } from 'bits-ui';
	import { parsePlacement } from '../../../internal/types.js';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'popover'> {
		open?: boolean;
		title?: string;
		class?: string;
		trigger: Snippet<[Record<string, unknown>]>;
		children?: Snippet;
	}

	let { open = $bindable(false), title, class: className, trigger, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('popover', rest, {
			placement: 'bottom',
			surface: 'overlayed',
			shape: 'mincurved',
			pad: 'pad-md',
			gap: 'gap-xs',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
	const pos = $derived(parsePlacement(s.placement ?? 'bottom'));
</script>

<BitsPopover.Root bind:open>
	<BitsPopover.Trigger>
		{#snippet child({ props })}
			{@render trigger(props)}
		{/snippet}
	</BitsPopover.Trigger>
	<BitsPopover.Portal>
		<BitsPopover.Content
			side={pos.side}
			align={pos.align}
			sideOffset={6}
			data-overlay="popover"
			data-shape={s.shape}
			data-text-size={s.textSize}
			class={['floating box', s.surface, s.pad, s.gap, className]}
		>
			{#if title}<p class="weight-600">{title}</p>{/if}
			<div class={s.textColor}>{@render children?.()}</div>
		</BitsPopover.Content>
	</BitsPopover.Portal>
</BitsPopover.Root>
