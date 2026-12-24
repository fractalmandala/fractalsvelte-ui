import NotificationCenterList, { type NotificationCenterListProps } from './NotificationCenterList.svelte';
import NotificationCenterPanel, { type NotificationCenterPanelProps } from './NotificationCenterPanel.svelte';
import NotificationCenterPortal, {
	type NotificationCenterPortalProps
} from './NotificationCenterPortal.svelte';
import NotificationCenterRoot, { type NotificationCenterRootProps } from './NotificationCenterRoot.svelte';
import NotificationCenterTrigger, {
	type NotificationCenterTriggerProps
} from './NotificationCenterTrigger.svelte';
import type { NotificationCenterContextValue } from './context.js';

export const NotificationCenter = {
	Root: NotificationCenterRoot,
	Trigger: NotificationCenterTrigger,
	Portal: NotificationCenterPortal,
	Panel: NotificationCenterPanel,
	List: NotificationCenterList
} as const;

export type {
	NotificationCenterContextValue,
	NotificationCenterListProps,
	NotificationCenterPanelProps,
	NotificationCenterPortalProps,
	NotificationCenterRootProps,
	NotificationCenterTriggerProps
};

export { useNotificationCenterContext } from './context.js';

export {
	NOTIFICATION_COUNTS,
	NOTIFICATION_FILTERS,
	NOTIFICATION_FILTER_LABEL,
	NOTIFICATION_MAX_HEIGHTS,
	NOTIFICATION_TONE_ICON,
	notificationCountLabel,
	notificationGroupBy,
	notificationInitials,
	notificationMaxHeightClass,
	type NotificationCenterCount,
	type NotificationCenterEntry,
	type NotificationCenterFilter,
	type NotificationCenterGroup,
	type NotificationCenterMaxHeight
} from './notification-center-tokens.js';
