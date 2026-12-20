<script lang="ts">
	import { Avatar as BitsAvatar, type AvatarFallbackProps as BitsAvatarFallbackProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface AvatarFallbackProps extends Omit<BitsAvatarFallbackProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize = 'text-sm',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AvatarFallbackProps = $props();
</script>

<BitsAvatar.Fallback
	bind:ref
	data-slot="avatar-fallback"
	class={['full row xcenter ycenter weight-600 select-none', textSize, textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAvatar.Fallback>
