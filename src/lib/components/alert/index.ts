import AlertDescription, { type AlertDescriptionProps } from './AlertDescription.svelte';
import AlertRoot, { type AlertRootProps } from './AlertRoot.svelte';
import AlertTitle, { type AlertTitleProps } from './AlertTitle.svelte';

export const Alert = {
	Root: AlertRoot,
	Title: AlertTitle,
	Description: AlertDescription
} as const;

export type { AlertDescriptionProps, AlertRootProps, AlertTitleProps };
