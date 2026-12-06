import { profile } from '../content'

// FIX|E DUCK wordmark; the bar renders as a blinking text caret.
export function Brand() {
  const { before, caret, after } = profile.brand
  return (
    <span className="brand" aria-label={`${before}${caret}${after}`}>
      <span aria-hidden="true">
        {before}
        <span className="brand__caret">{caret}</span>
        {after}
      </span>
    </span>
  )
}
