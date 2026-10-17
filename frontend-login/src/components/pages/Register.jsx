import { ArrowRight, AtSign, LockKeyhole, UserRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../Button'
import InputField from '../InputField'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const requirements = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'One uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { label: 'One number', test: (value) => /\d/.test(value) },
  { label: 'One special character', test: (value) => /[^A-Za-z0-9]/.test(value) },
]

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', terms: false })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const notify = useToast()
  const navigate = useNavigate()
  const passedCount = requirements.filter(({ test }) => test(form.password)).length
  const strength = useMemo(() => ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][passedCount], [passedCount])

  function update(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '', ...(name === 'password' ? { confirmPassword: '' } : {}) }))
    setServerError('')
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    else if (passedCount !== requirements.length) next.password = 'Meet all password requirements.'
    if (!form.confirmPassword) next.confirmPassword = 'Please confirm your password.'
    else if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    if (!form.terms) next.terms = 'Please accept the terms to continue.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function submit(event) {
    event.preventDefault()
    setServerError('')
    if (loading || !validate()) return
    setLoading(true)
    try {
      const result = await signUp({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      notify(result?.message || 'Your account has been created. Sign in to continue.')
      navigate('/login', { replace: true })
    } catch (error) {
      setServerError(error.response?.data?.message || (!error.response ? 'Unable to reach the server. Check your connection and try again.' : 'We could not create your account. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="form-heading"><span className="form-kicker">GET STARTED FOR FREE</span><h2>Create Your Account</h2><p>Set up your workspace in just a few steps</p></div>
      {serverError && <div className="form-alert" role="alert">{serverError}</div>}
      <form className="auth-form auth-form--register" onSubmit={submit} noValidate>
        <InputField id="register-name" name="name" label="Full name" placeholder="Rohan Kumar" autoComplete="name" icon={UserRound} value={form.name} onChange={update} error={errors.name} />
        <InputField id="register-email" name="email" label="Email address" type="email" placeholder="Example123@gmail.com" autoComplete="email" icon={AtSign} value={form.email} onChange={update} error={errors.email} />
        <InputField id="register-password" name="password" label="Password" type="password" placeholder="Create a strong password" autoComplete="new-password" icon={LockKeyhole} value={form.password} onChange={update} error={errors.password} />
        <div className="password-strength" aria-live="polite"><div className="strength-track" aria-label={`Password strength: ${strength}`}>{requirements.map((item, index) => <span key={item.label} className={index < passedCount ? 'is-passed' : ''} />)}</div><span>{form.password ? strength : 'Password strength'}</span></div>
        <ul className="password-requirements">{requirements.map(({ label, test }) => <li key={label} className={test(form.password) ? 'requirement-met' : ''}>{label}</li>)}</ul>
        <InputField id="register-confirm-password" name="confirmPassword" label="Confirm password" type="password" placeholder="Re-enter your password" autoComplete="new-password" icon={LockKeyhole} value={form.confirmPassword} onChange={update} error={errors.confirmPassword} />
        <div className="terms-group"><label className="checkbox-label"><input type="checkbox" name="terms" checked={form.terms} onChange={update} /><span>I agree to the <a href="mailto:support@example.com?subject=Terms%20of%20service">Terms of Service</a> and <a href="mailto:support@example.com?subject=Privacy%20policy">Privacy Policy</a></span></label>{errors.terms && <span className="field-message field-message--error">{errors.terms}</span>}</div>
        <Button type="submit" loading={loading} className="auth-submit">Create account <ArrowRight size={18} /></Button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </>
  )
}