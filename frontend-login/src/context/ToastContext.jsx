import { useCallback, useState } from 'react'
import Toast from '../components/Toast'
import { ToastContext } from './toastContextValue'

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const notify = useCallback((message, type = 'success') => setToast({ id: Date.now(), message, type }), [])
  const dismiss = useCallback(() => setToast(null), [])

  return (
    <ToastContext.Provider value={notify}>
      {children}
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={dismiss} />}
    </ToastContext.Provider>
  )
}
