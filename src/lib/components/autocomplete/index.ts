import { Combobox } from '../combobox/index.js';
import type {
	ComboboxArrowProps,
	ComboboxContentProps,
	ComboboxGroupHeadingProps,
	ComboboxGroupProps,
	ComboboxItemProps,
	ComboboxPortalProps,
	ComboboxViewportProps
} from '../combobox/index.js';
import AutocompleteEmpty, { type AutocompleteEmptyProps } from './AutocompleteEmpty.svelte';
import AutocompleteInput, { type AutocompleteInputProps } from './AutocompleteInput.svelte';
import AutocompleteRoot, { type AutocompleteRootProps } from './AutocompleteRoot.svelte';

export const Autocomplete = {
	Root: AutocompleteRoot,
	Input: AutocompleteInput,
	Empty: AutocompleteEmpty,
	Portal: Combobox.Portal,
	Content: Combobox.Content,
	Viewport: Combobox.Viewport,
	Group: Combobox.Group,
	GroupHeading: Combobox.GroupHeading,
	Item: Combobox.Item,
	Arrow: Combobox.Arrow
} as const;

export type AutocompleteArrowProps = ComboboxArrowProps;
export type AutocompleteContentProps = ComboboxContentProps;
export type AutocompleteGroupHeadingProps = ComboboxGroupHeadingProps;
export type AutocompleteGroupProps = ComboboxGroupProps;
export type AutocompleteItemProps = ComboboxItemProps;
export type AutocompletePortalProps = ComboboxPortalProps;
export type AutocompleteViewportProps = ComboboxViewportProps;

export type { AutocompleteEmptyProps, AutocompleteInputProps, AutocompleteRootProps };
export type { AutocompleteItemOption } from './AutocompleteRoot.svelte';
