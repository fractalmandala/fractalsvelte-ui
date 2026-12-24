import ListboxEmpty, { type ListboxEmptyProps } from './ListboxEmpty.svelte';
import ListboxGroup, { type ListboxGroupProps } from './ListboxGroup.svelte';
import ListboxGroupHeading, {
	type ListboxGroupHeadingProps
} from './ListboxGroupHeading.svelte';
import ListboxItem, { type ListboxItemProps, type ListboxItemState } from './ListboxItem.svelte';
import ListboxRoot, { type ListboxRootProps } from './ListboxRoot.svelte';
import ListboxSeparator, { type ListboxSeparatorProps } from './ListboxSeparator.svelte';
import ListboxValue, { type ListboxValueProps, type ListboxValueState } from './ListboxValue.svelte';

export const Listbox = {
	Root: ListboxRoot,
	Item: ListboxItem,
	Group: ListboxGroup,
	GroupHeading: ListboxGroupHeading,
	Separator: ListboxSeparator,
	Empty: ListboxEmpty,
	Value: ListboxValue
} as const;

export type {
	ListboxEmptyProps,
	ListboxGroupHeadingProps,
	ListboxGroupProps,
	ListboxItemProps,
	ListboxItemState,
	ListboxRootProps,
	ListboxSeparatorProps,
	ListboxValueProps,
	ListboxValueState
};

export { LISTBOX_MAX_HEIGHTS, type ListboxMaxHeight } from './listbox-tokens.js';
