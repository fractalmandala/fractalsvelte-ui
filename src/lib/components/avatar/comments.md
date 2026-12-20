# avatar comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## AvatarRoot.svelte

- `size`: Height and square width step of the avatar frame. @default 'h-xl'
- `shape`: Corner radius preset. @default 'round'
- `tone`: Status tone applying tinted surface, border, and foreground for fallback initials.
- `loadingStatus`: Bindable image loading status (`'loading' | 'loaded' | 'error'`). @default 'loading'
- `delayMs`: Delay in milliseconds before revealing the loaded image. @default 0
- `class`: Additional Fractalstyler classes merged last.

## AvatarImage.svelte

- `class`: Additional Fractalstyler classes merged last. Applies `full fit-cover` so images crop cleanly inside the avatar frame.

## AvatarFallback.svelte

- `textSize`: Font size step for fallback initials. @default 'text-sm'
- `textColor`: Optional explicit text color override.
- `class`: Additional Fractalstyler classes merged last.
