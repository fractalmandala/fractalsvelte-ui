import { createContext } from 'svelte';

export interface MobileNavContextValue {
	isOpen: () => boolean;
	close: () => void;
	isActive: (value: string, fallback: boolean) => boolean;
	activate: (value: string) => void;
}

export const [getMobileNavContext, setMobileNavContext, hasMobileNavContext] =
	createContext<MobileNavContextValue>();

const FALLBACK_CONTEXT: MobileNavContextValue = {
	isOpen: () => false,
	close: () => undefined,
	isActive: (_value, fallback) => fallback,
	activate: () => undefined
};

export function useMobileNavContext(): MobileNavContextValue {
	return hasMobileNavContext() ? getMobileNavContext() : FALLBACK_CONTEXT;
}
