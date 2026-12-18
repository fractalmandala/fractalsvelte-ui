<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luLoaderCircle } from '@fractaldesign/icons/lucide';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLSpanElement>, StylePropsFor<'spinner'> {
		label?: string;
	}

	let { label = 'Loading', class: className, ...rest }: Props = $props();

	const resolved = $derived(resolveStyle('spinner', rest, { size: 'h-md' }));
	const s = $derived(resolved.style);
</script>

<span
	{...resolved.attrs}
	role="status"
	aria-label={label}
	data-size={s.size}
	class={['inline-flex square anim-spin', s.textColor, className]}
>
	<Icon icon={luLoaderCircle} class="full" />
</span>
