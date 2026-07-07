import { Link } from 'react-router-dom'
import './Pages.css'

export default function ErrorPage() {
  return (
    <div className="error-page">
      <div className="error-page__inner">
        <div className="error-page__icon" aria-hidden="true">✈️</div>
        <div className="error-page__code" aria-label="Error 404">404</div>
        <h2>Page Not Found</h2>
        <p>The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.</p>
        <div className="error-page__links">
          <Link to="/" className="btn btn-primary btn-lg">← Back to Home</Link>
          <Link to="/hotels" className="btn btn-outline btn-lg">Browse Hotels</Link>
          <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
