# SheetHeader

Section header styled as a drawing sheet: a SHEET number label, the title, and a hairline rule running to the right edge.

- Sheets are numbered in page order with two digits (02 Specification, 03 Drawings, 04 Field tests, 05 Appendix). The hero is sheet 01.
- On the site the rule draws in from the left (scaleX, 1.2s) when the section scrolls into view.
- Title in `heading-sheet`; sections have 72px vertical padding (`space-72`).
