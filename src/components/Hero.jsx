import SearchBar from './SearchBar'
import './Hero.css'

const STATS = [
  { value: '2M+',  label: 'Happy Travelers', icon: '😊' },
  { value: '50K+', label: 'Hotels Listed',   icon: '🏨' },
  { value: '1000+',label: 'Bus Operators',   icon: '🚌' },
  { value: '4.8★', label: 'Avg. Rating',     icon: '⭐' },
]

export default function Hero({ title, subtitle, showSearch = false, showStats = false, compact = false }) {
  return (
    <section className={`hero ${compact ? 'hero--compact' : 'hero--full'}`}>
      <div className="hero__overlay" aria-hidden="true"/>
      <div className="hero__blob hero__blob-1" aria-hidden="true"/>
      <div className="hero__blob hero__blob-2" aria-hidden="true"/>

      <div className="hero__body">
        {!compact && (
          <div className="hero__eyebrow animate-fadeInDown">
            <span>✈️</span> India&apos;s Most Trusted Travel Platform
          </div>
        )}
        <h1 className="hero__title animate-fadeInUp">{title}</h1>
        {subtitle && <p className="hero__sub animate-fadeInUp delay-200">{subtitle}</p>}
        {showSearch && (
          <div className="hero__search animate-fadeInUp delay-300">
            <SearchBar />
          </div>
        )}
        {!compact && (
          <div className="hero__trust animate-fadeInUp delay-400">
            <span>🔒 Secure Payments</span>
            <span className="hero__dot" aria-hidden="true">·</span>
            <span>✅ Verified Properties</span>
            <span className="hero__dot" aria-hidden="true">·</span>
            <span>📞 24/7 Support</span>
          </div>
        )}
      </div>

      {showStats && (
        <div className="hero__stats">
          <div className="hero__stats-inner">
            {STATS.map(({ value, label, icon }) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-icon" aria-hidden="true">{icon}</span>
                <span className="hero__stat-val">{value}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
