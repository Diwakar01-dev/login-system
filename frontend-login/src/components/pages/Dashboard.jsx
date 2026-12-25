
import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  CircleUserRound,
  Clock3,
  Mail,
  ShieldCheck,
  Sparkles,
  LockKeyhole
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'
import Navbar from '../Navbar'
import heroImage from '../../assets/hero.png'

export default function Dashboard() {
  const { user } = useAuth()

  const [activeSection, setActiveSection] = useState('overview')
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  const name = user?.name?.trim() || 'User'

  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric'
      })
    : 'Not available'

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [passwordMessage, setPasswordMessage] = useState('')

  const details = [
    {
      icon: CircleUserRound,
      label: 'Full Name',
      value: user?.name || 'Not provided'
    },
    {
      icon: Mail,
      label: 'Email Address',
      value: user?.email || 'Not available'
    },
    {
      icon: CalendarDays,
      label: 'Member Since',
      value: joined
    }
  ]

  const handlePasswordChange = (event) => {
    event.preventDefault()

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setPasswordMessage('Please fill in all password fields.')
      return
    }

    if (passwords.newPassword.length < 8) {
      setPasswordMessage('New password must contain at least 8 characters.')
      return
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordMessage('New password and confirm password do not match.')
      return
    }

    setPasswordMessage(
      'Password update API is not connected yet. Please connect your backend endpoint.'
    )
  }

  const closePasswordModal = () => {
    setShowPasswordModal(false)
    setPasswordMessage('')
    setPasswords({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  return (
    <div className="dashboard-shell">
      <Navbar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onChangePassword={() => setShowPasswordModal(true)}
      />

      <main className="dashboard-main">
        {activeSection === 'overview' && (
          <>
            <section className="welcome-banner">
              <div className="welcome-content">
                <span className="welcome-eyebrow">
                  <Sparkles size={14} />
                  WELCOME TO NEXA
                </span>

                <h1>
                  Good to see you, <span>{name.split(' ')[0]}!</span>
                </h1>

                <p>Your account is set up and ready to use.</p>
              </div>

              <div className="welcome-illustration">
                <img src={heroImage} alt="Nexa illustration" />
              </div>
            </section>

            <section className="dashboard-section">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">ACCOUNT OVERVIEW</span>
                  <h2>Account Overview</h2>
                </div>

                <span className="status-pill">
                  <span />
                  Active
                </span>
              </div>

              <div className="account-grid">
                {details.map(({ icon: Icon, label, value }) => (
                  <article className="account-card" key={label}>
                    <span className="account-icon">
                      <Icon size={20} />
                    </span>

                    <div className="account-card-copy">
                      <span>{label}</span>
                      <strong title={value}>{value}</strong>
                    </div>

                    <ArrowUpRight
                      className="card-arrow"
                      size={17}
                      aria-hidden="true"
                    />
                  </article>
                ))}
              </div>
            </section>

            <section className="activity-card">
              <div className="activity-heading">
                <div>
                  <span className="section-kicker">YOUR WORKSPACE</span>
                  <h2>Recent Activity</h2>
                </div>

                <span className="activity-icon">
                  <Clock3 size={19} />
                </span>
              </div>

              <div className="empty-state">
                <span className="empty-art">
                  <Clock3 size={23} />
                </span>

                <h3>A Fresh Start</h3>

                <p>
                  When you start using your workspace,
                  your recent activity will show up here.
                </p>
              </div>
            </section>
          </>
        )}

        {activeSection === 'profile' && (
          <section className="activity-card">
            <div className="activity-heading">
              <div>
                <span className="section-kicker">PERSONAL INFORMATION</span>
                <h2>My Profile</h2>
              </div>

              <span className="activity-icon">
                <CircleUserRound size={20} />
              </span>
            </div>

            <div className="account-grid">
              {details.map(({ icon: Icon, label, value }) => (
                <article className="account-card" key={label}>
                  <span className="account-icon">
                    <Icon size={20} />
                  </span>

                  <div className="account-card-copy">
                    <span>{label}</span>
                    <strong title={value}>{value}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'settings' && (
          <section className="activity-card">
            <div className="activity-heading">
              <div>
                <span className="section-kicker">ACCOUNT PREFERENCES</span>
                <h2>Account Settings</h2>
              </div>

              <span className="activity-icon">
                <ShieldCheck size={20} />
              </span>
            </div>

            <div className="settings-content">
              <div className="settings-title">
                <LockKeyhole size={21} />

                <div>
                  <h3>Password and Security</h3>
                  <p>Manage your account password and security.</p>
                </div>
              </div>

              <button
                type="button"
                className="save-settings-button"
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </button>
            </div>
          </section>
        )}

        <footer className="dashboard-footer">
          <span>© 2026 DK. All rights reserved.</span>
          <span>Built for a better tomorrow.</span>
        </footer>
      </main>

      {showPasswordModal && (
        <div
          className="password-modal-overlay"
          onClick={closePasswordModal}
        >
          <div
            className="password-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="password-modal-header">
              <div>
                <span className="section-kicker">ACCOUNT SECURITY</span>
                <h2 id="password-modal-title">Change Password</h2>
              </div>

              <button
                type="button"
                className="modal-close-button"
                onClick={closePasswordModal}
                aria-label="Close password dialog"
              >
                ×
              </button>
            </div>

            <p className="password-modal-description">
              Enter your current password and choose a new password.
            </p>

            <form
              className="password-form"
              onSubmit={handlePasswordChange}
            >
              <label htmlFor="currentPassword">Current Password</label>
              <input
                id="currentPassword"
                type="password"
                autoComplete="current-password"
                placeholder="Enter current password"
                value={passwords.currentPassword}
                onChange={(event) =>
                  setPasswords({
                    ...passwords,
                    currentPassword: event.target.value
                  })
                }
              />

              <label htmlFor="newPassword">New Password</label>
              <input
                id="newPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Enter new password"
                value={passwords.newPassword}
                onChange={(event) =>
                  setPasswords({
                    ...passwords,
                    newPassword: event.target.value
                  })
                }
              />

              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Confirm new password"
                value={passwords.confirmPassword}
                onChange={(event) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword: event.target.value
                  })
                }
              />

              {passwordMessage && (
                <p className="password-message" role="status">
                  {passwordMessage}
                </p>
              )}

              <div className="password-modal-actions">
                <button
                  type="submit"
                  className="save-settings-button"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
