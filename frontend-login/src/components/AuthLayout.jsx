import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react'

export default function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="Product introduction">
        <a className="brand brand--light" href="/login" aria-label="Nexa home"><span className="brand-mark">n</span><span>nexa<span className="brand-dot">.</span></span></a>
        <div className="story-copy">
          <div className="eyebrow"><Sparkles size={14} /> YOUR WORKSPACE, REIMAGINED</div>
          <h1>Everything you need.<br /><span>All in one place.</span></h1>
          <p>A calmer, clearer way to stay focused and move your work forward.</p>
          <div className="story-note"><ShieldCheck size={18} /><span>Simple, secure access to your account</span><ArrowUpRight size={16} /></div>
        </div>
        <div className="story-footer"><span>Designed for your next big thing.</span><span>© 2026 Nexa</span></div>
      </section>
      <section className="auth-panel">
        <a className="brand brand--mobile" href="/login" aria-label="Nexa home"><span className="brand-mark">n</span><span>nexa<span className="brand-dot">.</span></span></a>
        <div className="auth-card">{children}</div>
        <p className="auth-legal">By continuing, you agree to our <a href="mailto:support@example.com?subject=Terms%20of%20service">Terms of Service</a> and <a href="mailto:support@example.com?subject=Privacy%20policy">Privacy Policy</a>.</p>
      </section>
    </main>
  )
}
