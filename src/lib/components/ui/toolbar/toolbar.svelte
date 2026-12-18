<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Toolbar as BitsToolbar } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'toolbar'> {
		label: string;
		class?: string;
		children?: Snippet;
	}

	let { label, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toolbar', rest, {
			gap: 'gap-xs',
			pad: 'pad-xs',
			surface: 'paneled',
			shape: 'mincurved',
			orientation: 'horizontal'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsToolbar.Root
	aria-label={label}
	orientation={s.orientation}
	data-shape={s.shape}
	class={['row wrap ycenter', s.surface, s.gap, s.pad, className]}
>
	{@render children?.()}
</BitsToolbar.Root>
