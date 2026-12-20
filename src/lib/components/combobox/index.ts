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
import ComboboxArrow, { type ComboboxArrowProps } from './ComboboxArrow.svelte';
import ComboboxInput, { type ComboboxInputProps } from './ComboboxInput.svelte';
import ComboboxRoot, { type ComboboxRootProps } from './ComboboxRoot.svelte';
import ComboboxTrigger, { type ComboboxTriggerProps } from './ComboboxTrigger.svelte';

export const Combobox = {
	Root: ComboboxRoot,
	Input: ComboboxInput,
	Trigger: ComboboxTrigger,
	Portal: ListboxPortal,
	Content: ListboxContent,
	Viewport: ListboxViewport,
	Group: ListboxGroup,
	GroupHeading: ListboxGroupHeading,
	Item: ListboxItem,
	ScrollUpButton: ListboxScrollUpButton,
	ScrollDownButton: ListboxScrollDownButton,
	Arrow: ComboboxArrow
} as const;

export type ComboboxContentProps = ListboxContentProps;
export type ComboboxGroupHeadingProps = ListboxGroupHeadingProps;
export type ComboboxGroupProps = ListboxGroupProps;
export type ComboboxItemProps = ListboxItemProps;
export type ComboboxPortalProps = ListboxPortalProps;
export type ComboboxScrollDownButtonProps = ListboxScrollDownButtonProps;
export type ComboboxScrollUpButtonProps = ListboxScrollUpButtonProps;
export type ComboboxViewportProps = ListboxViewportProps;

export type {
	ComboboxArrowProps,
	ComboboxInputProps,
	ComboboxRootProps,
	ComboboxTriggerProps
};
