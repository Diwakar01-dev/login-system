import { ArrowUpRight, CalendarDays, Check, CircleUserRound, Clock3, ShieldCheck, Sparkles } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import Navbar from '../Navbar'

export default function Dashboard() {
  const { user } = useAuth()
  const name = user?.name?.trim() || 'there'
  const joined = user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : 'Available in your profile'
  const details = [
    { icon: CircleUserRound, label: 'Account name', value: user?.name || 'Not provided', id: 'profile' },
    { icon: ShieldCheck, label: 'Email address', value: user?.email || 'Not available', id: 'settings' },
    { icon: CalendarDays, label: 'Member since', value: joined },
  ]

  return (
    <div className="dashboard-shell">
      <Navbar />
      <main className="dashboard-main">
        <section className="welcome-banner">
          <div className="welcome-orb welcome-orb--one" /><div className="welcome-orb welcome-orb--two" />
          <div className="welcome-content"><span className="welcome-eyebrow"><Sparkles size={14} /> YOUR SPACE IS READY</span><h1>Good to see you, {name.split(' ')[0]}<span>.</span></h1><p>Your account is set up and ready to go. Make this space your own.</p></div>
          <div className="welcome-illustration" aria-hidden="true"><div className="welcome-icon"><Check size={31} strokeWidth={2.4} /></div><span className="illustration-dot" /></div>
        </section>
        <section className="dashboard-section">
          <div className="section-heading"><div><span className="section-kicker">ACCOUNT OVERVIEW</span><h2>Your account</h2></div><span className="status-pill"><span /> Active</span></div>
          <div className="account-grid">{details.map(({ icon: Icon, label, value, id }) => <article className="account-card" key={label} id={id}><span className="account-icon"><Icon size={19} /></span><div className="account-card-copy"><span>{label}</span><strong title={value}>{value}</strong></div><ArrowUpRight className="card-arrow" size={17} aria-hidden="true" /></article>)}</div>
        </section>
        <section className="activity-card">
          <div className="activity-heading"><div><span className="section-kicker">YOUR WORKSPACE</span><h2>Recent activity</h2></div><span className="activity-icon"><Clock3 size={18} /></span></div>
          <div className="empty-state"><span className="empty-art"><Clock3 size={23} /></span><h3>A fresh start</h3><p>When you start using your workspace, your recent activity will show up here.</p></div>
        </section>
        <footer className="dashboard-footer">Made for focus. Built for you.</footer>
      </main>
    </div>
  )
}