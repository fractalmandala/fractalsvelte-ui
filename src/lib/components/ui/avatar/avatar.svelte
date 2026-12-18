<script lang="ts">
	import { Avatar as BitsAvatar } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'avatar'> {
		src?: string;
		alt?: string;
		fallback: string;
		class?: string;
	}

	let { src, alt = '', fallback, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('avatar', rest, {
			size: 'h-lg',
			shape: 'round',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsAvatar.Root
	class={['avatar', s.surface, s.textColor, className]}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-text-size={s.textSize}
>
	{#if src}<BitsAvatar.Image {src} {alt} class="fit-cover wfull hfull" />{/if}
	<BitsAvatar.Fallback class="row xcenter ycenter wfull hfull weight-500">{fallback}</BitsAvatar.Fallback>
</BitsAvatar.Root>
