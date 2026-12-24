# Copy Button

A button that writes text to the clipboard, confirms with a transient copied state, and announces the result to assistive tech. Bits UI ships no clipboard primitive, so this is a native `<button>` styled through the shared `button-props` builders — its visual axes are identical to `Button.Root`.

## CopyButtonRoot.svelte

- `text` accepts a string or a getter resolved at click time, so the payload can track live state (a generated token, a code block) without re-rendering the button.
- Clipboard path: `navigator.clipboard.writeText` first; on throw (or when the async API is unavailable, e.g. insecure origins) it falls back to a detached off-screen `<textarea>` + `document.execCommand('copy')`. The copied confirmation only fires when one of the two paths actually succeeds.
- The copied state is transient: a `setTimeout` (cleaned up on destroy) reverts after `timeout` ms; the icon swaps `luCopy` → `luCheck` tinted `text-success`, or the children snippet is replaced by `copiedLabel` text.
- Feedback for screen readers is a sibling `<span class="sr-only" role="status" aria-live="polite">` that only carries text during the copied window, so the announcement happens without moving focus.
- While the write promise is in flight the button keeps DOM focus and uses the house busy pattern (`aria-disabled="true"` + `data-pending` + `aria-busy` via `buildButtonAttrs`) instead of the native `disabled` attribute.
- `onclick` runs before the copy; calling `event.preventDefault()` in it skips the clipboard write entirely.
- With no `children`, the button becomes the square icon-only form automatically (`iconOnly` still forces it for labelled content).
