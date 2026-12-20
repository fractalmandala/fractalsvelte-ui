<script lang="ts">
	import { Avatar as BitsAvatar, type AvatarImageProps as BitsAvatarImageProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface AvatarImageProps extends Omit<BitsAvatarImageProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		child,
		...restProps
	}: AvatarImageProps = $props();
</script>

<BitsAvatar.Image
	bind:ref
	data-slot="avatar-image"
	class={['full fit-cover', className]}
	{...restProps}
	{child}
/>
