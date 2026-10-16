import LoadingSpinner from './LoadingSpinner'

export default function Button({ children, loading = false, className = '', ...props }) {
  return (
    <button className={`button-primary ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? <LoadingSpinner label="Please wait" /> : children}
    </button>
  )
}
