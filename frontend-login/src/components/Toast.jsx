import { CheckCircle2, CircleAlert, X } from 'lucide-react'
import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 4200)
    return () => window.clearTimeout(timer)
  }, [message, onClose])

  const Icon = type === 'error' ? CircleAlert : CheckCircle2
  return (
    <div className={`toast toast--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={19} aria-hidden="true" /><span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification"><X size={17} /></button>
    </div>
  )
}
