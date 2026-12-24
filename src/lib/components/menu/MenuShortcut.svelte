<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface MenuShortcutProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MenuShortcutProps = $props();
</script>

<span
	bind:this={ref}
	data-slot="menu-shortcut"
	class={['row ycenter xright gap-xs grow pl-lg text-xs font-mono', textColor, className]}
	{...restProps}
>
	{@render children?.()}
</span>
