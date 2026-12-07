# Brand

The FIX|E DUCK wordmark: IBM Plex Mono 500 at 0.08em tracking, with the bar drawn as a blinking yellow text caret.

- Markup: `<span class="brand" aria-label="FIX|E DUCK"><span aria-hidden="true">FIX<span class="brand__caret">|</span>E DUCK</span></span>`. The aria-label keeps screen readers from spelling out the caret.
- The caret is always `duck`; the letters are always `ink`. Never set the whole word in yellow.
- Size is free (15px in the top bar, 76px on the LinkedIn cover). Keep the tracking.
- The caret blinks at 1.1s steps; reduced motion stops it. On static media (images, print) it is a solid bar.
