import MenuArrow, { type MenuArrowProps } from '../../internal/menu/MenuArrow.svelte';
import MenuCheckboxGroup, {
	type MenuCheckboxGroupProps
} from '../../internal/menu/MenuCheckboxGroup.svelte';
import MenuCheckboxItem, {
	type MenuCheckboxItemProps
} from '../../internal/menu/MenuCheckboxItem.svelte';
import MenuGroup, { type MenuGroupProps } from '../../internal/menu/MenuGroup.svelte';
import MenuGroupHeading, {
	type MenuGroupHeadingProps
} from '../../internal/menu/MenuGroupHeading.svelte';
import MenuItem, { type MenuItemProps } from '../../internal/menu/MenuItem.svelte';
import MenuPortal, { type MenuPortalProps } from '../../internal/menu/MenuPortal.svelte';
import MenuRadioGroup, {
	type MenuRadioGroupProps
} from '../../internal/menu/MenuRadioGroup.svelte';
import MenuRadioItem, { type MenuRadioItemProps } from '../../internal/menu/MenuRadioItem.svelte';
import MenuSeparator, { type MenuSeparatorProps } from '../../internal/menu/MenuSeparator.svelte';
import MenuSub, { type MenuSubProps } from '../../internal/menu/MenuSub.svelte';
import MenuSubContent, {
	type MenuSubContentProps
} from '../../internal/menu/MenuSubContent.svelte';
import MenuSubTrigger, {
	type MenuSubTriggerProps
} from '../../internal/menu/MenuSubTrigger.svelte';
import ContextMenuContent, { type ContextMenuContentProps } from './ContextMenuContent.svelte';
import ContextMenuRoot, { type ContextMenuRootProps } from './ContextMenuRoot.svelte';
import ContextMenuTrigger, { type ContextMenuTriggerProps } from './ContextMenuTrigger.svelte';

export const ContextMenu = {
	Root: ContextMenuRoot,
	Trigger: ContextMenuTrigger,
	Portal: MenuPortal,
	Content: ContextMenuContent,
	Group: MenuGroup,
	GroupHeading: MenuGroupHeading,
	Item: MenuItem,
	CheckboxGroup: MenuCheckboxGroup,
	CheckboxItem: MenuCheckboxItem,
	RadioGroup: MenuRadioGroup,
	RadioItem: MenuRadioItem,
	Separator: MenuSeparator,
	Sub: MenuSub,
	SubTrigger: MenuSubTrigger,
	SubContent: MenuSubContent,
	Arrow: MenuArrow
} as const;

export type ContextMenuArrowProps = MenuArrowProps;
export type ContextMenuCheckboxGroupProps = MenuCheckboxGroupProps;
export type ContextMenuCheckboxItemProps = MenuCheckboxItemProps;
export type ContextMenuGroupProps = MenuGroupProps;
export type ContextMenuGroupHeadingProps = MenuGroupHeadingProps;
export type ContextMenuItemProps = MenuItemProps;
export type ContextMenuPortalProps = MenuPortalProps;
export type ContextMenuRadioGroupProps = MenuRadioGroupProps;
export type ContextMenuRadioItemProps = MenuRadioItemProps;
export type ContextMenuSeparatorProps = MenuSeparatorProps;
export type ContextMenuSubProps = MenuSubProps;
export type ContextMenuSubContentProps = MenuSubContentProps;
export type ContextMenuSubTriggerProps = MenuSubTriggerProps;

export type {
	ContextMenuContentProps,
	ContextMenuRootProps,
	ContextMenuTriggerProps
};
