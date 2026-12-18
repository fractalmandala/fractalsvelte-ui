<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'separator'> {}

	let { class: className, ...rest }: Props = $props();

	const resolved = $derived(resolveStyle('separator', rest, { orientation: 'horizontal' }));
	const s = $derived(resolved.style);
</script>

<div
	{...resolved.attrs}
	role="separator"
	aria-orientation={s.orientation}
	data-orientation={s.orientation}
	class={['separator', className]}
></div>
