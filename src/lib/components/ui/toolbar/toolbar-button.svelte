<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Toolbar as BitsToolbar } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'toolbar-button'> {
		onclick?: (event: MouseEvent) => void;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	}

	let { onclick, disabled = false, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toolbar-button', rest, {
			variant: 'ghost',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsToolbar.Button
	{onclick}
	{disabled}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor, className]}
>
	{@render children?.()}
</BitsToolbar.Button>
