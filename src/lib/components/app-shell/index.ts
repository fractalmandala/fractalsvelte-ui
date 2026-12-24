import AppShellBody, { type AppShellBodyProps } from './AppShellBody.svelte';
import AppShellFooter, { type AppShellFooterProps } from './AppShellFooter.svelte';
import AppShellHeader, { type AppShellHeaderProps } from './AppShellHeader.svelte';
import AppShellMain, { type AppShellMainProps } from './AppShellMain.svelte';
import AppShellRoot, { type AppShellRootProps } from './AppShellRoot.svelte';
import AppShellSidebar, { type AppShellSidebarProps } from './AppShellSidebar.svelte';

export const AppShell = {
	Root: AppShellRoot,
	Header: AppShellHeader,
	Body: AppShellBody,
	Sidebar: AppShellSidebar,
	Main: AppShellMain,
	Footer: AppShellFooter
} as const;

export type {
	AppShellBodyProps,
	AppShellFooterProps,
	AppShellHeaderProps,
	AppShellMainProps,
	AppShellRootProps,
	AppShellSidebarProps
};

export {
	APP_SHELL_SIDES,
	APP_SHELL_SURFACES,
	type AppShellSide,
	type AppShellSurface
} from './app-shell-tokens.js';
