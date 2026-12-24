export const APP_SHELL_SIDES = ['left', 'right'] as const;
export type AppShellSide = (typeof APP_SHELL_SIDES)[number];

export const APP_SHELL_SURFACES = ['main', 'panel', 'surface', 'vacant'] as const;
export type AppShellSurface = (typeof APP_SHELL_SURFACES)[number];

export const APP_SHELL_SURFACE_CLASS: Record<AppShellSurface, string> = {
	main: 'bg-main',
	panel: 'bg-panel',
	surface: 'bg-surface',
	vacant: 'vacant'
};

export const APP_SHELL_SIDEBAR_CLASS: Record<AppShellSide, string> = {
	left: 'sidebar-left',
	right: 'sidebar-right'
};

export const APP_SHELL_SIDEBAR_BORDER: Record<AppShellSide, string> = {
	left: 'br-sub',
	right: 'bl-sub'
};

export const APP_SHELL_DEFAULT_LABEL: Record<AppShellSide, string> = {
	left: 'Application sidebar',
	right: 'On this page'
};
