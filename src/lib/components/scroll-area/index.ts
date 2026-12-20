import ScrollAreaCorner, { type ScrollAreaCornerProps } from './ScrollAreaCorner.svelte';
import ScrollAreaRoot, { type ScrollAreaRootProps } from './ScrollAreaRoot.svelte';
import ScrollAreaScrollbar, { type ScrollAreaScrollbarProps } from './ScrollAreaScrollbar.svelte';
import ScrollAreaThumb, { type ScrollAreaThumbProps } from './ScrollAreaThumb.svelte';
import ScrollAreaViewport, { type ScrollAreaViewportProps } from './ScrollAreaViewport.svelte';

export const ScrollArea = {
	Root: ScrollAreaRoot,
	Viewport: ScrollAreaViewport,
	Scrollbar: ScrollAreaScrollbar,
	Thumb: ScrollAreaThumb,
	Corner: ScrollAreaCorner
} as const;

export type {
	ScrollAreaCornerProps,
	ScrollAreaRootProps,
	ScrollAreaScrollbarProps,
	ScrollAreaThumbProps,
	ScrollAreaViewportProps
};
