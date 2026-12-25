
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
  LockKeyhole,
  ChevronDown
} from 'lucide-react'

import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'

export default function Navbar({
  activeSection = 'overview',
  onSectionChange,
  onChangePassword
}) {
  const [open, setOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  const { signOut, user } = useAuth()
  const notify = useToast()

  const name = user?.name || 'Your account'

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  const navigationItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: LayoutDashboard
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: UserRound
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings
    }
  ]

  function handleNavigation(section) {
    onSectionChange?.(section)
    setOpen(false)
    setProfileMenuOpen(false)
  }

  function logout() {
    signOut()
    notify('You have been securely signed out.')
  }

  return (
    <>
      {open && (
        <button
          className="nav-scrim"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar${open ? ' sidebar--open' : ''}`}>
        <div className="sidebar-brand">
          <span className="brand-mark">D</span>
          <span>
            DK<span className="brand-dot">.</span>
          </span>

          <button
            className="sidebar-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <div className="nav-caption">WORKSPACE</div>

        <nav className="side-nav" aria-label="Main navigation">
          {navigationItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`side-link ${
                activeSection === id ? 'side-link--active' : ''
              }`}
              onClick={() => handleNavigation(id)}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <span className="avatar avatar--small">
              {initials || 'U'}
            </span>

            <span className="user-summary">
              <strong>{name}</strong>
              <small>{user?.email}</small>
            </span>
          </div>

          <button className="logout-link" onClick={logout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <header className="topbar">
        <button
          className="mobile-menu"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="topbar-title">
          {navigationItems.find((item) => item.id === activeSection)?.label ||
            'Overview'}
        </div>

        <div className="topbar-right">
          <span className="topbar-date">Your personal workspace</span>

          <div className="profile-menu-wrapper">
            <button
              type="button"
              className="profile-menu-trigger"
              onClick={() => setProfileMenuOpen((previous) => !previous)}
              aria-expanded={profileMenuOpen}
              aria-label="Open account menu"
            >
              <span className="avatar">{initials || 'U'}</span>

              <span className="profile-menu-name">{name}</span>

              <ChevronDown size={16} />
            </button>

            {profileMenuOpen && (
              <>
                <button
                  className="profile-menu-backdrop"
                  aria-label="Close account menu"
                  onClick={() => setProfileMenuOpen(false)}
                />

                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <span className="avatar">
                      {initials || 'U'}
                    </span>

                    <div>
                      <strong>{name}</strong>
                      <small>{user?.email}</small>
                    </div>
                  </div>

                  <div className="profile-dropdown-divider" />

                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => handleNavigation('profile')}
                  >
                    <UserRound size={17} />
                    My Profile
                  </button>

                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => handleNavigation('settings')}
                  >
                    <Settings size={17} />
                    Account Settings
                  </button>

                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => {
                      setProfileMenuOpen(false)
                      onChangePassword?.()
                    }}
                  >
                    <LockKeyhole size={17} />
                    Change Password
                  </button>

                  <div className="profile-dropdown-divider" />

                  <button
                    type="button"
                    className="profile-dropdown-item profile-dropdown-logout"
                    onClick={logout}
                  >
                    <LogOut size={17} />
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  )
}
