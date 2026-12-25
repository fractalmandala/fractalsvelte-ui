import { getContext, setContext } from 'svelte';

export interface PaginationContext {
	currentPage: () => number;
}

const PAGINATION_KEY = Symbol('fractalsvelte-ui:pagination');

export function setPaginationContext(value: PaginationContext) {
	setContext(PAGINATION_KEY, value);
}

export function getPaginationContext(): PaginationContext | undefined {
	return getContext<PaginationContext | undefined>(PAGINATION_KEY);
}
