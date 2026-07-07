import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">

            <div className="footer__brand">
              <Link to="/" className="footer__logo">✈️ Rent<span>Par</span></Link>
              <p>Your trusted travel companion for hotels, buses, and rentals across India. We make every journey seamless.</p>
              <div className="footer__social">
                {[['f','Facebook'],['𝕏','Twitter'],['▲','Instagram'],['in','LinkedIn']].map(([icon,label])=>(
                  <a key={label} href="#" aria-label={label} className="footer__social-btn">{icon}</a>
                ))}
              </div>
              <div className="footer__badges">
                <span>🔒 SSL Secured</span>
                <span>✅ RBI Compliant</span>
              </div>
            </div>

            <div className="footer__col">
              <h4>Explore</h4>
              <ul>
                {[['/', 'Home'],['/hotels','Hotels'],['/buses','Buses'],['/rentals','Rentals'],['/booking','Book Now']].map(([to,l])=>(
                  <li key={l}><Link to={to}>› {l}</Link></li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h4>Company</h4>
              <ul>
                {[['/about','About Us'],['/contact','Contact'],['#','Careers'],['#','Privacy Policy'],['#','Terms']].map(([to,l])=>(
                  <li key={l}>{to.startsWith('/') ? <Link to={to}>› {l}</Link> : <a href={to}>› {l}</a>}</li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h4>Contact</h4>
              <div className="footer__contact">
                <a href="tel:+919876543210">📞 +91 9876 543 210</a>
                <a href="mailto:support@rentpar.com">📧 support@rentpar.com</a>
                <p>📍 Mumbai, Maharashtra 400001</p>
                <p>🕐 24 / 7 Support</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>© {year} RentPar Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Made with ❤️ for Indian travelers</p>
        </div>
      </div>
    </footer>
  )
}
