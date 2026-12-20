import AvatarFallback, { type AvatarFallbackProps } from './AvatarFallback.svelte';
import AvatarImage, { type AvatarImageProps } from './AvatarImage.svelte';
import AvatarRoot, { type AvatarRootProps } from './AvatarRoot.svelte';

export const Avatar = {
	Root: AvatarRoot,
	Image: AvatarImage,
	Fallback: AvatarFallback
} as const;

export type { AvatarFallbackProps, AvatarImageProps, AvatarRootProps };
