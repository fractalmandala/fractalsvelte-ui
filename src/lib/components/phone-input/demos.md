# Phone Input demos

Every entry is one `PreviewStage` on `/components/phone-input`, tagged `demo="<id>"`.

- `basic` — a single phone input with a bound readout of the E.164 value and the parsed status.
- `country-scoping` — `countries` restricts the picker pool and `preferredCountries` reorders the suggested section.
- `validation` — built-in digit-length feedback on blur, plus an externally supplied `error` string.
- `form-submit` — a native `<form>` where the hidden `name` input posts E.164 while the visible field shows national formatting.
