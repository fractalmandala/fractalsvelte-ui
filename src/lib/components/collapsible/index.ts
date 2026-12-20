import CollapsibleContent, { type CollapsibleContentProps } from './CollapsibleContent.svelte';
import CollapsibleRoot, { type CollapsibleRootProps } from './CollapsibleRoot.svelte';
import CollapsibleTrigger, { type CollapsibleTriggerProps } from './CollapsibleTrigger.svelte';

export const Collapsible = {
	Root: CollapsibleRoot,
	Trigger: CollapsibleTrigger,
	Content: CollapsibleContent
} as const;

export type { CollapsibleContentProps, CollapsibleRootProps, CollapsibleTriggerProps };
