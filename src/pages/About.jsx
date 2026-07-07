import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import './Pages.css'

const VALUES = [
  { icon:'🤝', title:'Customer First',  desc:'Every decision we make starts and ends with how it benefits our travelers.' },
  { icon:'💡', title:'Innovation',      desc:'We constantly rethink travel tech to make your journey smoother.' },
  { icon:'⚡', title:'Reliability',     desc:'From booking to check-out, you can count on us 24 hours a day.' },
  { icon:'🌍', title:'Inclusivity',     desc:'Travel should be accessible to everyone — regardless of budget or location.' },
]

const TEAM = [
  { name:'Rajesh Kumar',  role:'CEO & Co-Founder',      emoji:'👨‍💼' },
  { name:'Priya Sharma',  role:'CTO & Co-Founder',      emoji:'👩‍💻' },
  { name:'Amit Patel',    role:'Head of Operations',    emoji:'👨‍🏭' },
  { name:'Neha Singh',    role:'Head of Customer Success', emoji:'👩‍💼' },
  { name:'Vikram Gupta',  role:'Lead Designer',         emoji:'🎨' },
  { name:'Ananya Mishra', role:'Growth & Marketing',    emoji:'📈' },
]

export default function About() {
  return (
    <>
      <Hero title="About RentPar" subtitle="Building India's most trusted travel platform since 2020." compact />

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🎯 Our Mission</div>
            <h2>Making Travel Accessible to Every Indian</h2>
          </div>
          <div className="about__mission">
            <p>At RentPar, we believe that travel should be affordable, seamless, and joyful for everyone. We started with one simple idea: why should booking a hotel, a bus, or a rental require three different apps? So we built one platform that does it all.</p>
            <p style={{ marginTop:'1rem' }}>Today we serve over 2 million travelers across 500+ Indian cities, connecting them with verified hotels, reliable bus operators, and quality rental properties — all at the best prices.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background:'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">💎 Our Values</div>
            <h2>What We Stand For</h2>
          </div>
          <div className="about__values">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title} className="about__val-card">
                <div className="about__val-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="about__stats">
        <div className="container">
          <h2>By The Numbers</h2>
          <div className="about__stats-grid">
            {[['2M+','Happy Travelers'],['50K+','Hotels Listed'],['1000+','Bus Operators'],['500+','Cities Covered'],['₹500Cr+','Bookings Facilitated'],['4.8★','Average Rating']].map(([v,l])=>(
              <div key={l} className="about__stat">
                <span className="about__stat-val">{v}</span>
                <span className="about__stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🏷️ What We Offer</div>
            <h2>Our Services</h2>
          </div>
          <div className="home__services">
            {[
              { icon:'🏨', title:'Hotel Booking',    desc:'50,000+ verified hotels from budget to luxury across India.' },
              { icon:'🚌', title:'Bus Booking',      desc:'500+ routes, 1000+ operators, real-time seat availability.' },
              { icon:'🏠', title:'Rental Properties',desc:'Apartments, PGs, hostels, and flats for any stay duration.' },
              { icon:'✈️', title:'Travel Packages',  desc:'Curated packages with flights, hotels, and local experiences.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="home__service-card">
                <div className="home__service-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background:'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">👥 Team</div>
            <h2>Meet the People Behind RentPar</h2>
          </div>
          <div className="about__team-grid">
            {TEAM.map(({ name, role, emoji }) => (
              <div key={name} className="about__team-card">
                <div className="about__team-avatar" aria-hidden="true">{emoji}</div>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container">
        <div className="about__cta">
          <h2>Ready to Start Your Journey?</h2>
          <p>Millions of travelers trust RentPar. Join them today.</p>
          <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/booking" className="btn btn-primary btn-lg">Book Now</Link>
            <Link to="/contact" className="btn btn-outline btn-lg">Contact Us</Link>
          </div>
        </div>
      </div>
    </>
  )
}
