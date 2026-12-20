# Pitfalls

Known traps discovered and guarded against in `fractalsvelte-ui`:

1. **`fractalstyler-lint .` runs self-mode**: Passing `.` audits `fractalstyler`, not `fractalsvelte-ui`. Always pass the absolute path `/Users/amrit/fractaldesign/packages/fractalsvelte-ui`.
2. **`class:list` false positive**: `fractalstyler-lint` flags `class:list` as an unknown `.list` class. Always use Svelte 5 `class={[...]}` arrays.
3. **Linter blind spot on `class={[...]}`**: `fractalstyler-lint` only scans quoted `class="..."` attributes; `scripts/gate.ts` explicitly parses static string tokens inside `class={[...]}` and checks them against `fractalstyler/registry.json`.
4. **Dialog Overlay scaling/nested traps**: Bits UI emits `data-starting-style`, `data-ending-style`, and `data-nested-open` on *both* `Dialog.Content` and `Dialog.Overlay`. Ensure overlays keep `--enter-scale: 1` and only `[data-dialog-content][data-nested-open]` shifts/scales.
5. **Bits UI `ButtonRootProps` discriminated union**: `ButtonRootProps` forbids passing both `href` and `type` simultaneously at the type level (`href` -> `AnchorElement`, `type` -> `ButtonElement`). Branch cleanly in `ButtonRoot.svelte` when delegating to `BitsButton.Root`.
6. **Svelte 5 root event delegation vs `child` snippets**: Event handlers attached directly on DOM elements inside a `child` snippet execute *after* component-level listeners; attach event callbacks to the component props so `preventDefault()` works reliably.
7. **Promise-returning action pending state**: Keep `disabled` false while `pending` is true (`aria-disabled="true"` + `data-pending=""` + `aria-busy="true"` + JS guard) so keyboard focus is preserved on the control.
8. **No module-level `$state(...)` singletons**: Keep all reactive state per component instance or controller instance for SvelteKit SSR safety.
