<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Collapsible as BitsCollapsible } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'collapsible'> {
		open?: boolean;
		label: string;
		class?: string;
		children?: Snippet;
	}

	let { open = $bindable(false), label, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('collapsible', rest, {
			gap: 'gap-sm',
			variant: 'outline',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsCollapsible.Root bind:open class={['box', s.gap, className]}>
	<BitsCollapsible.Trigger
		data-variant={s.variant}
		data-size={s.size}
		data-shape={s.shape}
		data-text-size={s.textSize}
		class={['row xcenter ycenter gap-xs px-md pointer focus-ring', s.surface]}
	>
		{label}
		<span class="caret"><Icon icon={luChevronDown} /></span>
	</BitsCollapsible.Trigger>
	<BitsCollapsible.Content class="collapse">
		<div class={s.textColor} data-text-size={s.textSize}>{@render children?.()}</div>
	</BitsCollapsible.Content>
</BitsCollapsible.Root>
