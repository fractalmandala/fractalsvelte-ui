<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import { useFlowContext, useFlowNodeContext } from './context.js';
	import { FLOW_HANDLE_PIN, FLOW_HANDLE_SIZE, type FlowSide } from './flow-tokens.js';

	export interface FlowHandleProps
		extends Omit<
			HTMLAttributes<HTMLSpanElement>,
			'class' | 'children' | 'role' | 'onauxclick' | 'ondblclick'
		> {
		side?: FlowSide;
		id?: string;
		label?: string;
		connected?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = 'right',
		id,
		label,
		connected = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FlowHandleProps = $props();

	const flow = useFlowContext();
	const owner = useFlowNodeContext();

	const handleId = $derived(id || `${owner.nodeId()}:${side}`);
	const text = $derived(label ?? `${side} handle on ${owner.nodeId() || 'node'}`);

	$effect(() => {
		if (!owner.nodeId()) return;
		return flow.registerHandle({
			id: handleId,
			nodeId: () => owner.nodeId(),
			side: () => side,
			node: () => ref
		});
	});
</script>

<span
	bind:this={ref}
	role="presentation"
	aria-hidden="true"
	data-slot="flow-handle"
	data-handle={handleId}
	data-side={side}
	title={text}
	class={[
		FLOW_HANDLE_PIN[side],
		'sized',
		'square',
		'round',
		'border-strong',
		connected ? 'bg-surface' : 'bg-button-secondary',
		owner.enabled() ? 'pointer-auto' : 'pointer-none',
		className
	]}
	{@attach cssVars(() => ({ '--size': FLOW_HANDLE_SIZE }))}
	{...restProps}
>
	{@render children?.()}
</span>
