# MobileNav demos

Every entry is one `PreviewStage` on `/components/mobile-nav`, tagged `demo="<id>"`.

- `basic` — hamburger trigger opening a left sheet with a bound `activeId`, a custom header snippet, links with icons, a badge and a footer.
- `placement` — the same sheet anchored to all four edges via `side`, with `width` on the rails and `height` on the top and bottom bars.
- `controller` — imperative open and close through `createMobileNavController()`, with an `onActiveChange` readout of the current page.
- `persistent` — `dismissible={false}` blocks Escape and backdrop clicks, `onDismissAttempt` counts the blocked attempts, and closing is logged to the stage console.
