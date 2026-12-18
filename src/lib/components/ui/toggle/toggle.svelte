<script lang="ts">
	import { Toggle as BitsToggle } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'toggle'> {
		pressed?: boolean;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	}

	let { pressed = $bindable(false), disabled = false, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toggle', rest, {
			variant: 'outline',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsToggle.Root
	bind:pressed
	{disabled}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['row xcenter ycenter gap-xs px-md pointer focus-ring', s.surface, s.textColor, className]}
>
	{@render children?.()}
</BitsToggle.Root>
