import './Loader.css'

export function Spinner({ size = 'md', text = 'Loading...' }) {
  return (
    <div className={`spin-wrap spin-wrap--${size}`} role="status">
      <div className={`spin spin--${size}`} aria-hidden="true" />
      {text && <p className="spin-text">{text}</p>}
    </div>
  )
}

export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="skel-grid" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skel-card">
          <div className="skeleton skel-img" />
          <div className="skel-body">
            <div className="skeleton skel-title" />
            <div className="skeleton skel-line" />
            <div className="skeleton skel-line skel-line--short" />
            <div className="skeleton skel-btn" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Loader({ text }) {
  return (
    <div className="loader-page" role="status">
      <Spinner size="lg" text={text} />
    </div>
  )
}
