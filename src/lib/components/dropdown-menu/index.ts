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
import DropdownMenuContent, {
	type DropdownMenuContentProps
} from './DropdownMenuContent.svelte';
import DropdownMenuRoot, { type DropdownMenuRootProps } from './DropdownMenuRoot.svelte';
import DropdownMenuTrigger, {
	type DropdownMenuTriggerProps
} from './DropdownMenuTrigger.svelte';

export const DropdownMenu = {
	Root: DropdownMenuRoot,
	Trigger: DropdownMenuTrigger,
	Portal: MenuPortal,
	Content: DropdownMenuContent,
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

export type DropdownMenuArrowProps = MenuArrowProps;
export type DropdownMenuCheckboxGroupProps = MenuCheckboxGroupProps;
export type DropdownMenuCheckboxItemProps = MenuCheckboxItemProps;
export type DropdownMenuGroupProps = MenuGroupProps;
export type DropdownMenuGroupHeadingProps = MenuGroupHeadingProps;
export type DropdownMenuItemProps = MenuItemProps;
export type DropdownMenuPortalProps = MenuPortalProps;
export type DropdownMenuRadioGroupProps = MenuRadioGroupProps;
export type DropdownMenuRadioItemProps = MenuRadioItemProps;
export type DropdownMenuSeparatorProps = MenuSeparatorProps;
export type DropdownMenuSubProps = MenuSubProps;
export type DropdownMenuSubContentProps = MenuSubContentProps;
export type DropdownMenuSubTriggerProps = MenuSubTriggerProps;

export type {
	DropdownMenuContentProps,
	DropdownMenuRootProps,
	DropdownMenuTriggerProps
};
