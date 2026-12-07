# Button

Rectangular mono-type link button with a 1.5px ink border; on hover it lifts up-left and drops a hard yellow offset shadow.

- Two variants: `.btn--solid` (ink fill, paper text) for the main action, plain `.btn` (outline) for the second. At most one solid button per group.
- Labels are short verb phrases in drawing language: "View drawings", "Start a collab".
- Hover uses `shadow-offset` with translate(-2px, -2px). No rounded corners, no soft shadows.
- Group buttons with a 12px gap (`space-12`).
