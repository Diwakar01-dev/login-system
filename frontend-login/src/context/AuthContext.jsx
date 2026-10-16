import { useCallback, useEffect, useMemo, useState } from 'react'
import { clearToken, fetchCurrentUser, getToken, loginUser, registerUser } from '../services/authAPI'
import { AuthContext } from './authContextValue'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    let active = true
    async function restoreSession() {
      if (!getToken()) {
        if (active) setCheckingSession(false)
        return
      }
      try {
        const currentUser = await fetchCurrentUser()
        if (active) setUser(currentUser)
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 404) {
          clearToken()
        } else if (active) {
          setSessionError('Your saved session could not be verified. Check your connection and try signing in again.')
        }
        if (active) setUser(null)
      } finally {
        if (active) setCheckingSession(false)
      }
    }
    restoreSession()
    return () => { active = false }
  }, [])

  const signIn = useCallback(async (credentials, remember) => {
    await loginUser(credentials, remember)
    try {
      const currentUser = await fetchCurrentUser()
      setUser(currentUser)
      return currentUser
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 404) clearToken()
      throw error
    }
  }, [])
  const signUp = useCallback((details) => registerUser(details), [])
  const signOut = useCallback(() => {
    clearToken()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, checkingSession, sessionError, signIn, signUp, signOut }), [user, checkingSession, sessionError, signIn, signUp, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
