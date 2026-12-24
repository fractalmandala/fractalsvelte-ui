import type {
	MenuContentProps,
	MenuGroupHeadingProps,
	MenuGroupProps,
	MenuItemProps,
	MenuPortalProps,
	MenuSeparatorProps
} from '../menu/index.js';
import { Menu } from '../menu/index.js';
import SplitButtonAction, { type SplitButtonActionProps } from './SplitButtonAction.svelte';
import SplitButtonRoot, { type SplitButtonRootProps } from './SplitButtonRoot.svelte';
import SplitButtonTrigger, { type SplitButtonTriggerProps } from './SplitButtonTrigger.svelte';

export const SplitButton = {
	Root: SplitButtonRoot,
	Action: SplitButtonAction,
	Trigger: SplitButtonTrigger,
	Portal: Menu.Portal,
	Content: Menu.Content,
	Group: Menu.Group,
	GroupHeading: Menu.GroupHeading,
	Item: Menu.Item,
	Separator: Menu.Separator
} as const;

export type SplitButtonContentProps = MenuContentProps;
export type SplitButtonGroupHeadingProps = MenuGroupHeadingProps;
export type SplitButtonGroupProps = MenuGroupProps;
export type SplitButtonItemProps = MenuItemProps;
export type SplitButtonPortalProps = MenuPortalProps;
export type SplitButtonSeparatorProps = MenuSeparatorProps;

export type { SplitButtonActionProps, SplitButtonRootProps, SplitButtonTriggerProps };
