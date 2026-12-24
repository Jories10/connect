import { useId, type ReactNode } from 'react'
import './EmptyState.css'

export interface EmptyStateProps {
  title: string
  description: string
  children?: ReactNode
}

export function EmptyState({
  title,
  description,
  children,
}: EmptyStateProps) {
  const headingId = useId()
  const descriptionId = useId()

  return (
    <section
      className="ui-empty-state"
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
    >
      <h2 className="ui-empty-state__title" id={headingId}>
        {title}
      </h2>
      <p className="ui-empty-state__description" id={descriptionId}>
        {description}
      </p>
      {children != null && (
        <div className="ui-empty-state__actions">{children}</div>
      )}
    </section>
  )
}