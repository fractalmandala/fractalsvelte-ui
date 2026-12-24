import { createContext } from 'svelte';

export interface CarouselSlideMeta {
	node: HTMLElement;
	label?: string;
}

export interface CarouselContextValue {
	registerSlide: (meta: CarouselSlideMeta) => () => void;
	registerTrack: (node: HTMLElement | null) => void;
	setDragging: (next: boolean) => void;
	syncFromScroll: (scrollLeft: number) => void;
	finishDrag: (scrollLeft: number, velocity: number) => void;
	setIndex: (next: number) => void;
	go: (delta: number) => void;
	index: () => number;
	pages: () => number;
	total: () => number;
	perView: () => number;
	loop: () => boolean;
	position: (node: HTMLElement | null) => number;
}

export const [getCarouselContext, setCarouselContext, hasCarouselContext] =
	createContext<CarouselContextValue>();

const FALLBACK_CONTEXT: CarouselContextValue = {
	registerSlide: () => () => undefined,
	registerTrack: () => undefined,
	setDragging: () => undefined,
	syncFromScroll: () => undefined,
	finishDrag: () => undefined,
	setIndex: () => undefined,
	go: () => undefined,
	index: () => 0,
	pages: () => 1,
	total: () => 0,
	perView: () => 1,
	loop: () => false,
	position: () => -1
};

export function useCarouselContext(): CarouselContextValue {
	return hasCarouselContext() ? getCarouselContext() : FALLBACK_CONTEXT;
}
