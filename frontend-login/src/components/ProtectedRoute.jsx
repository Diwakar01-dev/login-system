import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoadingSpinner from './LoadingSpinner'

export default function ProtectedRoute({ children }) {
  const { user, checkingSession } = useAuth()
  const location = useLocation()
  if (checkingSession) return <LoadingSpinner label="Restoring your account" fullScreen />
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}
