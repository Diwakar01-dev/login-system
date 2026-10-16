export default function LoadingSpinner({ label = 'Loading', fullScreen = false }) {
  return (
    <div className={`loading-wrap${fullScreen ? ' loading-wrap--screen' : ''}`} role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span className="loading-label">{label}</span>
    </div>
  )
}
