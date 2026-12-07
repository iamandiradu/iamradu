# TopBar

Sticky navigation bar: brand on the left, section links, and the availability tag on the right.

- Background `paper-deep` at 88% with a 6px backdrop blur and a hairline bottom border.
- Links are mono 13px in `ink-dim`, `ink` on hover.
- Below 820px the links hide and only brand and tag remain.
- On the site it is `position: sticky; top: 0`; sections use `scroll-margin-top: 64px` to clear it.
