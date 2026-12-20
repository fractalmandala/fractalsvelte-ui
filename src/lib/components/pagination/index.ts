import PaginationNextButton, { type PaginationNextButtonProps } from './PaginationNextButton.svelte';
import PaginationPage, { type PaginationPageProps } from './PaginationPage.svelte';
import PaginationPrevButton, { type PaginationPrevButtonProps } from './PaginationPrevButton.svelte';
import PaginationRoot, { type PaginationRootProps } from './PaginationRoot.svelte';

export const Pagination = {
	Root: PaginationRoot,
	PrevButton: PaginationPrevButton,
	NextButton: PaginationNextButton,
	Page: PaginationPage
} as const;

export type {
	PaginationNextButtonProps,
	PaginationPageProps,
	PaginationPrevButtonProps,
	PaginationRootProps
};
