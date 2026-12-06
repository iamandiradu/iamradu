import type { ReactNode } from 'react'
import { useDrawOnView } from '../useDrawOnView'

type Props = {
  id: string
  sheet: string
  title: string
  children: ReactNode
}

// One "drawing sheet" of the blueprint: numbered header plus content.
export function Sheet({ id, sheet, title, children }: Props) {
  const ref = useDrawOnView<HTMLElement>()

  return (
    <section id={id} ref={ref} className="sheet" aria-labelledby={`${id}-title`}>
      <header className="sheet__head">
        <span className="sheet__no">SHEET {sheet}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="sheet__rule" aria-hidden="true" />
      </header>
      {children}
    </section>
  )
}
