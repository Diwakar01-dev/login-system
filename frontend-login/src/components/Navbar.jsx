import { LayoutDashboard, LogOut, Menu, Settings, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { signOut, user } = useAuth()
  const notify = useToast()
  const name = user?.name || 'Your account'
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  function logout() {
    signOut()
    notify('You have been securely signed out.')
  }

  return (
    <>
      {open && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <aside className={`sidebar${open ? ' sidebar--open' : ''}`}>
        <div className="sidebar-brand"><span className="brand-mark">n</span><span>nexa<span className="brand-dot">.</span></span><button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="side-link side-link--active" href="/dashboard" onClick={() => setOpen(false)}><LayoutDashboard size={18} />Overview</a>
          <a className="side-link" href="#profile" onClick={() => setOpen(false)}><UserRound size={18} />Profile</a>
          <a className="side-link" href="#settings" onClick={() => setOpen(false)}><Settings size={18} />Settings</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-user"><span className="avatar avatar--small">{initials || 'U'}</span><span className="user-summary"><strong>{name}</strong><small>{user?.email}</small></span></div>
          <button className="logout-link" onClick={logout}><LogOut size={17} />Sign out</button>
        </div>
      </aside>
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={22} /></button>
        <div className="topbar-title">Overview</div>
        <div className="topbar-right"><span className="topbar-date">Your personal workspace</span><span className="avatar">{initials || 'U'}</span></div>
      </header>
    </>
  )
}
