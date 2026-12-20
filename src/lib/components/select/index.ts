import ListboxContent, {
	type ListboxContentProps
} from '../../internal/listbox/ListboxContent.svelte';
import ListboxGroup, { type ListboxGroupProps } from '../../internal/listbox/ListboxGroup.svelte';
import ListboxGroupHeading, {
	type ListboxGroupHeadingProps
} from '../../internal/listbox/ListboxGroupHeading.svelte';
import ListboxItem, { type ListboxItemProps } from '../../internal/listbox/ListboxItem.svelte';
import ListboxPortal, {
	type ListboxPortalProps
} from '../../internal/listbox/ListboxPortal.svelte';
import ListboxScrollDownButton, {
	type ListboxScrollDownButtonProps
} from '../../internal/listbox/ListboxScrollDownButton.svelte';
import ListboxScrollUpButton, {
	type ListboxScrollUpButtonProps
} from '../../internal/listbox/ListboxScrollUpButton.svelte';
import ListboxViewport, {
	type ListboxViewportProps
} from '../../internal/listbox/ListboxViewport.svelte';
import SelectRoot, { type SelectRootProps } from './SelectRoot.svelte';
import SelectTrigger, { type SelectTriggerProps } from './SelectTrigger.svelte';
import SelectValue, { type SelectValueProps } from './SelectValue.svelte';

export const Select = {
	Root: SelectRoot,
	Trigger: SelectTrigger,
	Value: SelectValue,
	Portal: ListboxPortal,
	Content: ListboxContent,
	Viewport: ListboxViewport,
	Group: ListboxGroup,
	GroupHeading: ListboxGroupHeading,
	Item: ListboxItem,
	ScrollUpButton: ListboxScrollUpButton,
	ScrollDownButton: ListboxScrollDownButton
} as const;

export type SelectContentProps = ListboxContentProps;
export type SelectGroupHeadingProps = ListboxGroupHeadingProps;
export type SelectGroupProps = ListboxGroupProps;
export type SelectItemProps = ListboxItemProps;
export type SelectPortalProps = ListboxPortalProps;
export type SelectScrollDownButtonProps = ListboxScrollDownButtonProps;
export type SelectScrollUpButtonProps = ListboxScrollUpButtonProps;
export type SelectViewportProps = ListboxViewportProps;

export type { SelectRootProps, SelectTriggerProps, SelectValueProps };
