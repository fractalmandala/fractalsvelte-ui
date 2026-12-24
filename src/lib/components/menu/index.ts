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
import MenuContent, { type MenuContentProps } from './MenuContent.svelte';
import MenuRoot, { type MenuRootProps } from './MenuRoot.svelte';
import MenuShortcut, { type MenuShortcutProps } from './MenuShortcut.svelte';
import MenuTrigger, { type MenuTriggerProps } from './MenuTrigger.svelte';

export const Menu = {
	Root: MenuRoot,
	Trigger: MenuTrigger,
	Portal: MenuPortal,
	Content: MenuContent,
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
	Arrow: MenuArrow,
	Shortcut: MenuShortcut
} as const;

export type {
	MenuArrowProps,
	MenuCheckboxGroupProps,
	MenuCheckboxItemProps,
	MenuContentProps,
	MenuGroupHeadingProps,
	MenuGroupProps,
	MenuItemProps,
	MenuPortalProps,
	MenuRadioGroupProps,
	MenuRadioItemProps,
	MenuRootProps,
	MenuSeparatorProps,
	MenuShortcutProps,
	MenuSubContentProps,
	MenuSubProps,
	MenuSubTriggerProps,
	MenuTriggerProps
};
