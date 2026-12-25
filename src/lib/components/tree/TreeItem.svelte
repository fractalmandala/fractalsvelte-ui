<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown, luChevronRight } from '@fractaldesign/icons/lucide';
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		useTreeContext,
		useTreeItemContext,
		setTreeItemContext,
		type TreeItemEntry,
		type TreeItemState
	} from './context.js';

	export interface TreeItemProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'value' | 'role' | 'aria-expanded' | 'aria-level' | 'aria-selected' | 'tabindex'
		> {
		value: string;
		label?: string;
		disabled?: boolean;
		defaultExpanded?: boolean;
		expandOnClick?: boolean;
		leading?: Snippet<[TreeItemState]>;
		trailing?: Snippet<[TreeItemState]>;
		ref?: HTMLElement | null;
		class?: ClassValue;
		rowClass?: ClassValue;
		groupClass?: ClassValue;
		children?: Snippet;
	}

	let {
		value,
		label,
		disabled = false,
		defaultExpanded = false,
		expandOnClick = true,
		leading,
		trailing,
		ref = $bindable(null),
		class: className,
		rowClass,
		groupClass,
		children,
		...restProps
	}: TreeItemProps = $props();

	const tree = useTreeContext();
	const parent = useTreeItemContext();
	const parentValue = parent.value() || null;
	const level = parent.level() + (parentValue ? 1 : 0);
	const ancestors = parent.ancestors();

	setTreeItemContext({
		value: () => value,
		level: () => level,
		ancestors: () => ancestors
	});

	const branch = $derived(children !== undefined);
	const entryId = $derived(tree.uid(value));
	const entry = $derived<TreeItemEntry>({
		id: entryId,
		value,
		label: () => label ?? value,
		disabled: () => disabled,
		branch: () => branch,
		node: () => ref,
		level: () => level,
		parent: () => parentValue,
		ancestors: () => ancestors
	});

	$effect(() => {
		if (defaultExpanded) untrack(() => tree.seedExpansion(value, true));
		const unregister = untrack(() => tree.register(entry));
		return () => untrack(unregister);
	});

	const selected = $derived(tree.isSelected(value));
	const expanded = $derived(branch && tree.isExpanded(value));
	const focused = $derived(tree.isFocused(value));
	const state = $derived<TreeItemState>({ selected, expanded, focused, branch, level });
</script>

<div
	bind:this={ref}
	id={entryId}
	role="treeitem"
	tabindex={focused ? 0 : -1}
	aria-expanded={branch ? expanded : undefined}
	aria-selected={selected}
	aria-level={level}
	aria-disabled={disabled || undefined}
	data-slot="tree-item"
	data-level={level}
	data-branch={branch || undefined}
	data-selected={selected || undefined}
	data-expanded={expanded || undefined}
	class={['box wfull min0 focus-none', disabled ? 'text-muted' : '', className]}
	onfocus={() => {
		if (!disabled) tree.setFocused(value);
	}}
	{...restProps}
>
	<div
		role="presentation"
		class={[
			'row ycenter gap-xs wfull min0 px-xs py-xs mincurved select-none pointer',
			focused ? 'bg-panel' : '',
			selected ? 'state-selected text-theme weight-500' : '',
			rowClass
		]}
		onpointerdown={(event: PointerEvent) => event.preventDefault()}
		onclick={(event: MouseEvent) => {
			if (disabled) return;
			tree.focusValue(value);
			if (expandOnClick && branch) tree.toggleExpansion(value);
			tree.commit(value, event.ctrlKey || event.metaKey, event.shiftKey);
		}}
	>
		<span
			role="presentation"
			aria-hidden="true"
			class={[
				'row xcenter ycenter shrink-0 square h-sm mincurved',
				branch ? 'text-muted' : '',
				branch && !disabled ? 'pointer' : ''
			]}
			onclick={(event: MouseEvent) => {
				if (!branch || disabled) return;
				event.stopPropagation();
				tree.focusValue(value);
				tree.toggleExpansion(value);
			}}
		>
			{#if branch}
				<Icon icon={expanded ? luChevronDown : luChevronRight} size={13} />
			{/if}
		</span>
		{#if leading}
			<span class="row xcenter ycenter shrink-0" aria-hidden="true">{@render leading(state)}</span>
		{/if}
		<span class="grow min0 truncate">{label ?? value}</span>
		{#if trailing}
			<span class="row ycenter gap-xs shrink-0 text-xs text-muted">{@render trailing(state)}</span>
		{/if}
	</div>

	{#if branch && expanded}
		<div role="group" class={['box wfull min0', tree.indentClass(), groupClass]}>
			{@render children?.()}
		</div>
	{/if}
</div>
