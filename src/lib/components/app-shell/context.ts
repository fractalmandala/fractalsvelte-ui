import { createContext } from 'svelte';

export interface AppShellContextValue {
	fit: () => boolean;
	clamped: () => boolean;
	sidebarOpen: () => boolean;
	setSidebarOpen: (next: boolean) => void;
}

export const [getAppShellContext, setAppShellContext, hasAppShellContext] =
	createContext<AppShellContextValue>();

const FALLBACK_CONTEXT: AppShellContextValue = {
	fit: () => false,
	clamped: () => false,
	sidebarOpen: () => true,
	setSidebarOpen: () => undefined
};

export function useAppShellContext(): AppShellContextValue {
	return hasAppShellContext() ? getAppShellContext() : FALLBACK_CONTEXT;
}
