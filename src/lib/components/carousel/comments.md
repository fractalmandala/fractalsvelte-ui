# carousel comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## CarouselRoot.svelte

- Scroll-snap carousel hand-rolled on Fractalstyler's `.reel` and `.carousel-track` recipes — Bits UI ships no carousel. The root is a named `region` with `aria-roledescription="carousel"`, owns the slide registry, the current index, the drag/scroll sync and the polite live region.
- Pages are `total - perView + 1`, so with several slides per view the index addresses the first visible slide of each page and never scrolls past the end.
- Autoplay takes `true` (5000 ms) or an explicit millisecond interval (floored at 100 ms) and pauses on hover, focus, drag, and `prefers-reduced-motion`.
- Slides register from an attachment that writes to the very list it reads; registration and unregistration run inside `untrack` to avoid a read-write effect loop.
- Announcements deduplicate by appending a space when the message repeats, so the live region always re-fires.

## CarouselTrack.svelte

- The track is the `.reel` element itself: `.reel` provides the flex row plus `scroll-snap-type: inline mandatory`, and children snap via the registry's `.reel > *` rule, so no snap logic is hand-written.
- `draggable` toggles the registry states `.is-draggable` (grab cursor) and `.is-dragging` (grabbing cursor, snapping suspended); the drag uses pointer capture, a 6 px movement threshold before a drag starts, and a velocity estimate in px/ms fed to `Carousel.finishDrag` for momentum settling.
- Scroll events sync the index only while no drag is in flight.

## CarouselSlide.svelte

- Registers itself with the root, so pips, the live region and bounds know the slide count and each slide's position (`Slide n of m` fallback label).
- With `perView > 1` and no explicit `width` class, the slide measures its rail (client width minus the track gap) through a `ResizeObserver` and writes a pixel width through an attachment — Fractalstyler has no fractional-width ladder, so the geometry is measured, not classed.
- Passing `width` (any width class token) skips measurement entirely.

## CarouselPrevious.svelte / CarouselNext.svelte

- Plain buttons styled through the shared `buildButtonClasses` / `buildButtonAttrs` visual axes, mirroring the pagination arrows. Disabled automatically at the rail ends unless `loop` is on.
- Default icons are `luChevronLeft` / `luChevronRight`; `children` replaces them.

## CarouselPips.svelte

- One dot button per page (bare `button.carousel-dot` tap targets wrapping a `.dot`), with an `.indicator.carousel-pip.spring.spring-snappy` that covers the active dot exactly and is moved by writing `--ix`, `--iy`, `--iw`, `--ih` through an attachment; the pip paints in `currentColor`, so it inherits the row's ink.
- Dots are labelled `Go to slide n`; the current one gets `aria-current="true"`.

## context.ts

- `createContext` + `FALLBACK_CONTEXT` + `useCarouselContext()` triplet; the fallback makes every part inert-but-renderable outside a `Carousel.Root`.

## carousel-vars.ts

- Attachment helpers that write custom properties or a measured pixel width onto an element, the house alternative to `style=`.
