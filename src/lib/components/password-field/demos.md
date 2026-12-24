# Password Field demos

Every entry is one `PreviewStage` on `/components/password-field`, tagged `demo="<id>"`.

- `reveal` — a single password field whose eye button flips the input type; the announcement line mirrors the reveal state.
- `composed` — Label plus PasswordField inside a Field.Root, pairing a current and a new password with the right autocomplete hints.
- `bound-visibility` — `bind:visible` driving a global "show passwords" switch, with `showToggle={false}` on the fields.
- `sizes-states` — field height rungs, corner shapes, and the disabled, readonly, and invalid treatments.
