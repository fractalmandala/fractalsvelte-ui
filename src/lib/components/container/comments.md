# Container

Centred wrapper that caps content at a maximum measure. Ported from the GPUI `layout/Container.svelte`.

- The GPUI edition faked clamping with fixed pixel widths because GPUI flex could not centre `auto` margins; on the DOM the Fractalstyler `clamp-*` classes (`max-width: var(--measure-*)` plus `margin-inline: auto`) do it natively, so a single `div` suffices — no centring parent row.
- GPUI's `size` union (`half | wide | full | fluid | prose`) collapses onto the canonical `Measure` axis from `tokens.ts` (DECISIONS rule 9): `half` ≈ `measure-xl`, `wide` ≈ `measure-2xl`, `full`/`prose` ≈ `measure-lg`, `fluid` = `measure-full`. `measure-full` resolves to `wfull` instead of a clamp.
- For the reading-measure feel of GPUI's `prose` size, pass `class="prose"` — the `prose` component class already bundles clamp, centring, column direction and gap.
- The container is always a flex column (`.box`) so stacked children pick up the `gap` prop; add `row` via `class` to switch the stacking axis.
