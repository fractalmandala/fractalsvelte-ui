import CardDescription, { type CardDescriptionProps } from './CardDescription.svelte';
import CardFooter, { type CardFooterProps } from './CardFooter.svelte';
import CardRoot, { type CardRootProps } from './CardRoot.svelte';
import CardTitle, { type CardTitleProps } from './CardTitle.svelte';

export const Card = {
	Root: CardRoot,
	Title: CardTitle,
	Description: CardDescription,
	Footer: CardFooter
} as const;

export type { CardDescriptionProps, CardFooterProps, CardRootProps, CardTitleProps };
