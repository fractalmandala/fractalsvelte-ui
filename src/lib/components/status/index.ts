import StatusDot, { type StatusDotProps } from './StatusDot.svelte';
import StatusRoot, { type StatusRootProps } from './StatusRoot.svelte';

export const Status = {
	Root: StatusRoot,
	Dot: StatusDot
} as const;

export type { StatusDotProps, StatusRootProps };
