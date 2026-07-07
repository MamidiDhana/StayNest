import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import HotelCard from '../components/HotelCard'
import TestimonialCard from '../components/TestimonialCard'
import Newsletter from '../components/Newsletter'
import FAQ from '../components/FAQ'
import { CardSkeletonGrid } from '../components/Loader'
import useHotels from '../hooks/useHotels'
import './Pages.css'

const DESTINATIONS = [
  { name:'Goa',     emoji:'🏖️', tag:'Beaches' },
  { name:'Jaipur',  emoji:'🏰', tag:'Heritage' },
  { name:'Kerala',  emoji:'🌴', tag:'Backwaters' },
  { name:'Ladakh',  emoji:'⛰️', tag:'Adventure' },
  { name:'Mumbai',  emoji:'🏙️', tag:'Citylife' },
  { name:'Varanasi',emoji:'🛕', tag:'Spiritual' },
]

const SERVICES = [
  { icon:'🏨', title:'Hotel Booking',    desc:'Curated stays with verified reviews and best-price guarantee.' },
  { icon:'🚌', title:'Bus Tickets',      desc:'Comfortable intercity travel across 500+ routes in India.' },
  { icon:'🏠', title:'Rental Properties',desc:'Apartments, PGs, hostels, and flats — short or long stay.' },
  { icon:'✈️', title:'Travel Packages',  desc:'All-inclusive curated tour packages for your perfect holiday.' },
]

const TESTIMONIALS = [
  { name:'Rajesh Kumar', role:'Family Traveler', rating:5, trip:'Goa Family Trip', text:'RentPar made our family vacation effortless! Found an amazing beachside hotel at half the price of booking directly. The customer support was incredibly helpful when we needed to extend our stay.' },
  { name:'Priya Sharma', role:'Business Traveler', rating:5, trip:'Delhi Business Trip', text:'I travel every week for work and RentPar is my go-to. Clean interface, instant confirmation, and their bus booking saved me so much compared to flights.' },
  { name:'Amit Singh', role:'Solo Backpacker', rating:5, trip:'Ladakh Solo Trek', text:'As a budget traveler, I love the rental section — found a great hostel in Leh for ₹500/night. The app is intuitive and the listings are accurate.' },
  { name:'Neha Patel', role:'Weekend Tripper', rating:4, trip:'Jaipur Weekend', text:'Booked everything in under 10 minutes — hotel, bus, done! Great prices and the cancellation policy is fair. Will definitely use again for my next trip.' },
]

export default function Home() {
  const { filteredHotels: hotels, loading, error } = useHotels({ limit: 6 })

  return (
    <>
      <Hero
        title="Your Journey Starts Here"
        subtitle="Book hotels, buses, and rentals across India — all in one seamless platform."
        showSearch
        showStats
      />

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🌟 What We Offer</div>
            <h2>All Your Travel Needs in One Place</h2>
            <p>From budget stays to luxury hotels, bus tickets to vacation rentals — we have you covered.</p>
          </div>
          <div className="home__services">
            {SERVICES.map(({ icon, title, desc }) => (
              <div key={title} className="home__service-card">
                <div className="home__service-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="section" style={{ background:'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">📍 Destinations</div>
            <h2>Popular Destinations</h2>
            <p>Explore India&apos;s most loved places — from sun-drenched beaches to majestic mountains.</p>
          </div>
          <div className="home__destinations">
            {DESTINATIONS.map(({ name, emoji, tag }) => (
              <Link to="/hotels" key={name} className="home__dest-card">
                <span className="home__dest-emoji" aria-hidden="true">{emoji}</span>
                <span className="home__dest-tag">{tag}</span>
                <h3>{name}</h3>
                <span className="home__dest-cta">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🏨 Featured</div>
            <h2>Top-Rated Hotels</h2>
            <p>Handpicked properties with exceptional reviews from verified guests.</p>
          </div>
          {error && (
            <div className="pg__error">
              <p>⚠️ {error}</p>
              <button className="btn btn-outline" onClick={() => window.location.reload()}>Retry</button>
            </div>
          )}
          {loading ? (
            <CardSkeletonGrid count={6} />
          ) : (
            <div className="home__cards-grid">
              {hotels.map(h => <HotelCard key={h.id} hotel={h} />)}
            </div>
          )}
          <div className="home__see-more">
            <Link to="/hotels" className="btn btn-outline btn-lg">View All Hotels →</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background:'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">💎 Why RentPar</div>
            <h2>The Smarter Way to Travel</h2>
          </div>
          <div className="home__why-grid">
            {[
              { icon:'💰', title:'Best Price Guarantee', desc:'We match or beat any price. If you find it cheaper, we refund the difference.' },
              { icon:'🔒', title:'100% Secure Booking',  desc:'Bank-grade encryption on all transactions. Your data is always safe.' },
              { icon:'⚡', title:'Instant Confirmation',  desc:'Receive booking confirmation in seconds, not hours.' },
              { icon:'🤝', title:'Trusted Partners',      desc:'Only verified hotels, verified operators, and vetted rental properties.' },
              { icon:'📱', title:'Easy Cancellations',    desc:'Flexible cancellation with full refunds up to 48 hours before check-in.' },
              { icon:'🌍', title:'Pan-India Coverage',    desc:'500+ cities, 50,000+ listings, and growing every day.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="home__why-card">
                <span className="home__why-icon" aria-hidden="true">{icon}</span>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">❤️ Reviews</div>
            <h2>What Our Travelers Say</h2>
            <p>Real reviews from real travelers. We&apos;re proud of every one.</p>
          </div>
          <div className="home__cards-grid">
            {TESTIMONIALS.map((t, i) => <TestimonialCard key={i} testimonial={t} />)}
          </div>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </>
  )
}
