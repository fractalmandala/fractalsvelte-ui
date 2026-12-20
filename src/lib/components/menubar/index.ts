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
import MenubarContent, { type MenubarContentProps } from './MenubarContent.svelte';
import MenubarMenu, { type MenubarMenuProps } from './MenubarMenu.svelte';
import MenubarRoot, { type MenubarRootProps } from './MenubarRoot.svelte';
import MenubarTrigger, { type MenubarTriggerProps } from './MenubarTrigger.svelte';

export const Menubar = {
	Root: MenubarRoot,
	Menu: MenubarMenu,
	Trigger: MenubarTrigger,
	Portal: MenuPortal,
	Content: MenubarContent,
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

export type MenubarArrowProps = MenuArrowProps;
export type MenubarCheckboxGroupProps = MenuCheckboxGroupProps;
export type MenubarCheckboxItemProps = MenuCheckboxItemProps;
export type MenubarGroupProps = MenuGroupProps;
export type MenubarGroupHeadingProps = MenuGroupHeadingProps;
export type MenubarItemProps = MenuItemProps;
export type MenubarPortalProps = MenuPortalProps;
export type MenubarRadioGroupProps = MenuRadioGroupProps;
export type MenubarRadioItemProps = MenuRadioItemProps;
export type MenubarSeparatorProps = MenuSeparatorProps;
export type MenubarSubProps = MenuSubProps;
export type MenubarSubContentProps = MenuSubContentProps;
export type MenubarSubTriggerProps = MenuSubTriggerProps;

export type {
	MenubarContentProps,
	MenubarMenuProps,
	MenubarRootProps,
	MenubarTriggerProps
};
