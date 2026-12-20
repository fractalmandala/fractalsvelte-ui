import ToolbarButton, { type ToolbarButtonProps } from './ToolbarButton.svelte';
import ToolbarGroup, { type ToolbarGroupProps } from './ToolbarGroup.svelte';
import ToolbarGroupItem, { type ToolbarGroupItemProps } from './ToolbarGroupItem.svelte';
import ToolbarLink, { type ToolbarLinkProps } from './ToolbarLink.svelte';
import ToolbarRoot, { type ToolbarRootProps } from './ToolbarRoot.svelte';

export const Toolbar = {
	Root: ToolbarRoot,
	Button: ToolbarButton,
	Link: ToolbarLink,
	Group: ToolbarGroup,
	GroupItem: ToolbarGroupItem
} as const;

export type {
	ToolbarButtonProps,
	ToolbarGroupItemProps,
	ToolbarGroupProps,
	ToolbarLinkProps,
	ToolbarRootProps
};
