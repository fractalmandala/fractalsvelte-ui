import PhoneInputRoot, { type PhoneInputRootProps } from './PhoneInputRoot.svelte';
import type { PhoneCountry, PhoneInputDetails, PhoneStatus } from './phone-input-tokens.js';

export const PhoneInput = {
	Root: PhoneInputRoot
} as const;

export type { PhoneCountry, PhoneInputDetails, PhoneInputRootProps, PhoneStatus };
