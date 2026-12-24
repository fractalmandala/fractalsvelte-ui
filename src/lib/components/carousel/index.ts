import CarouselNext, { type CarouselNextProps } from './CarouselNext.svelte';
import CarouselPips, { type CarouselPipsProps } from './CarouselPips.svelte';
import CarouselPrevious, { type CarouselPreviousProps } from './CarouselPrevious.svelte';
import CarouselRoot, { type CarouselRootProps } from './CarouselRoot.svelte';
import CarouselSlide, { type CarouselSlideProps } from './CarouselSlide.svelte';
import CarouselTrack, { type CarouselTrackProps } from './CarouselTrack.svelte';

export const Carousel = {
	Root: CarouselRoot,
	Track: CarouselTrack,
	Slide: CarouselSlide,
	Previous: CarouselPrevious,
	Next: CarouselNext,
	Pips: CarouselPips
} as const;

export type {
	CarouselNextProps,
	CarouselPipsProps,
	CarouselPreviousProps,
	CarouselRootProps,
	CarouselSlideProps,
	CarouselTrackProps
};
export type { CarouselSlideMeta } from './context.js';
