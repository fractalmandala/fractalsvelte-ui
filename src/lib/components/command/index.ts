import { computeCommandScore } from 'bits-ui';
import CommandEmpty, { type CommandEmptyProps } from './CommandEmpty.svelte';
import CommandGroup, { type CommandGroupProps } from './CommandGroup.svelte';
import CommandGroupHeading, {
	type CommandGroupHeadingProps
} from './CommandGroupHeading.svelte';
import CommandGroupItems, { type CommandGroupItemsProps } from './CommandGroupItems.svelte';
import CommandInput, { type CommandInputProps } from './CommandInput.svelte';
import CommandItem, { type CommandItemProps } from './CommandItem.svelte';
import CommandLinkItem, { type CommandLinkItemProps } from './CommandLinkItem.svelte';
import CommandList, { type CommandListProps } from './CommandList.svelte';
import CommandLoading, { type CommandLoadingProps } from './CommandLoading.svelte';
import CommandRoot, { type CommandRootProps } from './CommandRoot.svelte';
import CommandSeparator, { type CommandSeparatorProps } from './CommandSeparator.svelte';
import CommandViewport, { type CommandViewportProps } from './CommandViewport.svelte';

export const Command = {
	Root: CommandRoot,
	Input: CommandInput,
	List: CommandList,
	Viewport: CommandViewport,
	Empty: CommandEmpty,
	Group: CommandGroup,
	GroupHeading: CommandGroupHeading,
	GroupItems: CommandGroupItems,
	Item: CommandItem,
	LinkItem: CommandLinkItem,
	Separator: CommandSeparator,
	Loading: CommandLoading
} as const;

export { computeCommandScore };

export type {
	CommandEmptyProps,
	CommandGroupHeadingProps,
	CommandGroupItemsProps,
	CommandGroupProps,
	CommandInputProps,
	CommandItemProps,
	CommandLinkItemProps,
	CommandListProps,
	CommandLoadingProps,
	CommandRootProps,
	CommandSeparatorProps,
	CommandViewportProps
};
