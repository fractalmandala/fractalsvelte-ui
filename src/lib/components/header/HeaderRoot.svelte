<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align, Gap, Size, TextSize } from '../../tokens.js';
	import {
		HEADER_ROW_ALIGN_CLASS,
		HEADER_SURFACE_CLASS,
		type HeaderPad,
		type HeaderSurface
	} from './header-tokens.js';

	export interface HeaderRootProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		surface?: HeaderSurface;
		bordered?: boolean;
		sticky?: boolean;
		size?: Size;
		gap?: Gap;
		pad?: HeaderPad;
		align?: Align;
		textSize?: TextSize;
		label?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		surface = 'surface',
		bordered = true,
		sticky = true,
		size,
		gap = 'gap-md',
		pad,
		align = 'center',
		textSize = 'text-md',
		label,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HeaderRootProps = $props();
</script>

<header
	bind:this={ref}
	data-slot="header"
	data-surface={surface}
	data-sticky={sticky}
	aria-label={label}
	class={[
		'app-header',
		HEADER_SURFACE_CLASS[surface],
		bordered ? 'bb-sub' : '',
		sticky ? '' : 'relative',
		size,
		gap,
		pad,
		HEADER_ROW_ALIGN_CLASS[align],
		textSize,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</header>
