<script lang="ts">
	import { Avatar as BitsAvatar, type AvatarRootProps as BitsAvatarRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size, Tone } from '../../tokens.js';

	export interface AvatarRootProps extends Omit<BitsAvatarRootProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		tone?: Tone;
		class?: ClassValue;
	}

	let {
		size = 'h-xl',
		shape = 'round',
		tone,
		loadingStatus = $bindable('loading'),
		delayMs = 0,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AvatarRootProps = $props();
</script>

<BitsAvatar.Root
	bind:loadingStatus
	{delayMs}
	bind:ref
	data-slot="avatar"
	data-shape={shape}
	data-tone={tone}
	class={[
		'relative row xcenter ycenter shrink-0 overflow-hidden select-none square',
		tone ? '' : 'bg-panel text-secondary border-subtle',
		size,
		shape,
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAvatar.Root>
