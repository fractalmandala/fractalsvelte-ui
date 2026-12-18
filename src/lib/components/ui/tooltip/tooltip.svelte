<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tooltip as BitsTooltip } from 'bits-ui';
	import { parsePlacement } from '../../../internal/types.js';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'tooltip'> {
		text: string;
		class?: string;
		trigger: Snippet<[Record<string, unknown>]>;
	}

	let { text, class: className, trigger, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('tooltip', rest, {
			placement: 'top',
			surface: 'overlayed',
			shape: 'mincurved',
			textSize: 'text-xs'
		})
	);
	const s = $derived(resolved.style);
	const pos = $derived(parsePlacement(s.placement ?? 'top'));
</script>

<BitsTooltip.Provider>
	<BitsTooltip.Root>
		<BitsTooltip.Trigger>
			{#snippet child({ props })}
				{@render trigger(props)}
			{/snippet}
		</BitsTooltip.Trigger>
		<BitsTooltip.Portal>
			<BitsTooltip.Content
				side={pos.side}
				align={pos.align}
				sideOffset={6}
				data-overlay="tooltip"
				data-shape={s.shape}
				data-text-size={s.textSize}
				class={['floating px-sm py-xs', s.surface, s.pad, s.textColor, className]}
			>
				{text}
			</BitsTooltip.Content>
		</BitsTooltip.Portal>
	</BitsTooltip.Root>
</BitsTooltip.Provider>
