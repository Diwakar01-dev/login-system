import { ArrowRight, AtSign, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Button from '../Button'
import InputField from '../InputField'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
function getErrorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message
  if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.'
  if (!error.response) return 'Unable to reach the server. Check your connection and try again.'
  return 'We could not sign you in. Please try again.'
}

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, sessionError } = useAuth()
  const notify = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  function update(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setServerError('')
  }

  function validate() {
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function submit(event) {
    event.preventDefault()
    setServerError('')
    if (loading || !validate()) return
    setLoading(true)
    try {
      await signIn({ email: form.email.trim().toLowerCase(), password: form.password }, form.remember)
      notify('Welcome back. You are signed in.')
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (error) {
      setServerError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="form-heading"><span className="form-kicker">WELCOME TO OUR Loginsystem </span><h2>Welcome Back</h2><p>Sign in to continue to your account</p></div>
      {sessionError && <div className="form-alert" role="status">{sessionError}</div>}
      {serverError && <div className="form-alert" role="alert">{serverError}</div>}
      <form className="auth-form" onSubmit={submit} noValidate>
        <InputField id="login-email" name="email" label="Email address" type="email" placeholder="Admin123@gmail.com" autoComplete="email" icon={AtSign} value={form.email} onChange={update} error={errors.email} />
        <InputField id="login-password" name="password" label="Password" type="password" placeholder="Enter your password" autoComplete="current-password" icon={LockKeyhole} value={form.password} onChange={update} error={errors.password} />
        <div className="form-options"><label className="checkbox-label"><input type="checkbox" name="remember" checked={form.remember} onChange={update} /><span>Remember me</span></label><a href="mailto:support@example.com?subject=Password%20reset" className="text-link">Forgot password?</a></div>
        <Button type="submit" loading={loading} className="auth-submit">Sign in <ArrowRight size={18} /></Button>
      </form>
      <p className="auth-switch">New to login-system? <Link to="/register">Create an account</Link></p>
    </>
  )
}