import './Loader.css'

export interface LoaderProps {
  label?: string
}

export function Loader({ label = 'Loading' }: LoaderProps) {
  return (
    <div className="ui-loader" role="status" aria-live="polite" aria-atomic="true">
      <span className="ui-loader__spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}