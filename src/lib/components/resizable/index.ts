import ResizableHandle, { type ResizableHandleProps } from './ResizableHandle.svelte';
import ResizablePanel, { type ResizablePanelProps } from './ResizablePanel.svelte';
import ResizableRoot, { type ResizableRootProps } from './ResizableRoot.svelte';

export const Resizable = {
	Root: ResizableRoot,
	Panel: ResizablePanel,
	Handle: ResizableHandle
} as const;

export type { ResizableHandleProps, ResizablePanelProps, ResizableRootProps };
