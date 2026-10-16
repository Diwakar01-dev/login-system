import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export default function InputField({ id, label, icon: Icon, type = 'text', error, hint, ...props }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-shell">
        {Icon && <Icon className="field-icon" size={18} aria-hidden="true" />}
        <input id={id} type={isPassword && visible ? 'text' : type} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} {...props} />
        {isPassword && <button className="visibility-toggle" type="button" onClick={() => setVisible((shown) => !shown)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
      </div>
      {error && <span className="field-message field-message--error" id={`${id}-error`}>{error}</span>}
      {!error && hint && <span className="field-message" id={`${id}-hint`}>{hint}</span>}
    </div>
  )
}
