import { useState } from 'react'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail]     = useState('')
  const [done, setDone]       = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setDone(true); setEmail('') }, 800)
    setTimeout(() => setDone(false), 4000)
  }

  return (
    <section className="nl">
      <div className="nl__inner container">
        <div className="nl__text">
          <div className="nl__tag">📬 Newsletter</div>
          <h2>Get Exclusive Travel Deals</h2>
          <p>Subscribe and be the first to know about flash sales, destination guides, and seasonal offers.</p>
          <ul className="nl__perks">
            <li>🎁 Welcome coupon on signup</li>
            <li>🔔 Early access to deals</li>
            <li>📖 Weekly travel inspiration</li>
          </ul>
        </div>

        <div className="nl__form-wrap">
          {done ? (
            <div className="nl__success animate-scaleIn">
              <span className="nl__success-icon" aria-hidden="true">✓</span>
              <h3>You&apos;re subscribed!</h3>
              <p>Check your inbox for a welcome offer.</p>
            </div>
          ) : (
            <form className="nl__form" onSubmit={handleSubmit}>
              <h3>Stay in the loop</h3>
              <p>Join 500,000+ travelers already subscribed.</p>
              <div className="nl__input-row">
                <input
                  type="email" placeholder="your@email.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  required aria-label="Email address"
                />
                <button type="submit" className="btn btn-accent" disabled={loading}>
                  {loading ? '...' : 'Subscribe'}
                </button>
              </div>
              <p className="nl__privacy">No spam, ever. Unsubscribe anytime.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
