<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		setStepperItemContext,
		useStepperContext,
		type StepperEntry,
		type StepperItemState
	} from './context.js';
	import { stepperStatusOf, type StepperStatus } from './stepper-tokens.js';

	export interface StepperStepProps
		extends Omit<
			HTMLAttributes<HTMLLIElement>,
			'class' | 'children' | 'value' | 'aria-current' | 'oninput' | 'onchange'
		> {
		label?: string;
		completed?: boolean;
		error?: boolean;
		disabled?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[StepperItemState]>;
	}

	let {
		label,
		completed = false,
		error = false,
		disabled = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StepperStepProps = $props();

	const uid = $props.id();
	const stepper = useStepperContext();

	let triggerNode: HTMLElement | null = $state(null);

	const index = $derived(stepper.indexOf(uid));
	const total = $derived(stepper.count());
	const position = $derived(index < 0 ? 0 : index);
	const current = $derived(position === stepper.value());
	const along = $derived(stepper.orientation() === 'horizontal');
	const status = $derived<StepperStatus>(
		stepperStatusOf({
			error,
			current,
			completed,
			past: position < stepper.value()
		})
	);
	const locked = $derived(stepper.linear() && position > stepper.value() + 1);
	const blocked = $derived(disabled || stepper.disabled() || locked);
	const rule = $derived(stepper.connectors() && !along && position > 0);
	const accessibleName = $derived(label || `Step ${position + 1}`);
	const triggerId = $derived(`${uid}-trigger`);
	const contentId = $derived(`${uid}-content`);

	const itemState = $derived<StepperItemState>({
		index: position,
		total,
		status,
		selected: current,
		locked
	});

	const entry: StepperEntry = {
		id: uid,
		label: () => accessibleName,
		disabled: () => disabled || stepper.disabled(),
		node: () => triggerNode
	};

	$effect(() => {
		const unregister = stepper.register(entry);
		return unregister;
	});

	setStepperItemContext({
		id: () => uid,
		index: () => position,
		total: () => total,
		label: () => accessibleName,
		status: () => status,
		disabled: () => blocked,
		locked: () => locked,
		tone: () => (status === 'error' ? 'danger' : status === 'complete' ? 'success' : ''),
		activate: () => stepper.go(position),
		triggerId: () => triggerId,
		contentId: () => contentId,
		setTriggerNode: (node) => {
			triggerNode = node;
		}
	});
</script>

<li
	bind:this={ref}
	role="listitem"
	aria-current={current ? 'step' : undefined}
	data-slot="stepper-item"
	data-state={status}
	data-index={position}
	class={[
		along ? 'row wrap ycenter min0 grow wmin-xs' : 'box min0',
		along ? 'gap-xs' : stepper.contentGap(),
		className
	]}
	{...restProps}
>
	{#if rule}
		<span class="wfull bt-sub" aria-hidden="true"></span>
	{/if}
	{@render children?.(itemState)}
</li>
