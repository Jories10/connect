import { Button } from './Button'
import './ErrorMessage.css'

export interface ErrorMessageProps {
  message: string
  onRetry?: () => void
  retryLabel?: string
}

export function ErrorMessage({
  message,
  onRetry,
  retryLabel = 'Try again',
}: ErrorMessageProps) {
  return (
    <div className="ui-error-message" role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  )
}