import TabsContent, { type TabsContentProps } from './TabsContent.svelte';
import TabsList, { type TabsListProps } from './TabsList.svelte';
import TabsRoot, { type TabsRootProps } from './TabsRoot.svelte';
import TabsTrigger, { type TabsTriggerProps } from './TabsTrigger.svelte';

export const Tabs = {
	Root: TabsRoot,
	List: TabsList,
	Trigger: TabsTrigger,
	Content: TabsContent
} as const;

export type { TabsContentProps, TabsListProps, TabsRootProps, TabsTriggerProps };
