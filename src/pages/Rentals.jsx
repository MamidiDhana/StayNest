import { useState, useMemo } from 'react'
import Hero from '../components/Hero'
import RentalCard from '../components/RentalCard'
import './Pages.css'

const RENTALS = [
  { id:1,  type:'Apartment', title:'3 BHK Modern Apartment',     image:'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=280&fit=crop', price:25000, city:'Mumbai',    state:'Maharashtra', rating:5, description:'Spacious apartment with modular kitchen, gym access, and 24×7 security in a prime location.', amenities:['WiFi','Parking','Gym','AC'] },
  { id:2,  type:'Hostel',    title:'Budget Hostel Downtown',      image:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=280&fit=crop', price:5000,  city:'Bangalore', state:'Karnataka',   rating:4, description:'Affordable dorms and private rooms with common kitchen, lounge, and events.', amenities:['WiFi','Laundry','Kitchen'] },
  { id:3,  type:'PG',        title:'Premium PG Accommodation',    image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=280&fit=crop', price:12000, city:'Delhi',     state:'Delhi',       rating:4, description:'Fully-furnished PG with all utilities, meals, and housekeeping included.', amenities:['WiFi','Meals','AC','Laundry'] },
  { id:4,  type:'Flat',      title:'2 BHK Cozy Flat',             image:'https://images.unsplash.com/photo-1576597335994-61ef089d4724?w=400&h=280&fit=crop', price:18000, city:'Pune',      state:'Maharashtra', rating:5, description:'Beautiful flat near city centre with covered parking and nearby metro access.', amenities:['Parking','WiFi','Power Backup'] },
  { id:5,  type:'Apartment', title:'4 BHK Luxury Sea View',       image:'https://images.unsplash.com/photo-1560460457-7d3a07db0fca?w=400&h=280&fit=crop', price:45000, city:'Goa',       state:'Goa',         rating:5, description:'Premium apartment with stunning sea view, pool access, and beach proximity.', amenities:['Pool','WiFi','AC','Parking','Sea View'] },
  { id:6,  type:'Hostel',    title:'Social Hostel Hitech City',   image:'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=400&h=280&fit=crop', price:6000,  city:'Hyderabad',  state:'Telangana',   rating:4, description:'Vibrant social hostel with co-working spaces, events, and friendly community.', amenities:['WiFi','Co-work','Kitchen','Lounge'] },
  { id:7,  type:'PG',        title:'Girls PG – Bandra West',      image:'https://images.unsplash.com/photo-1554995207-c18e338bda91?w=400&h=280&fit=crop', price:10000, city:'Mumbai',     state:'Maharashtra', rating:5, description:'Secure ladies-only PG with biometric entry, CCTV, meals, and AC rooms.', amenities:['Security','WiFi','AC','Meals'] },
  { id:8,  type:'Flat',      title:'3 BHK Family Flat',           image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=280&fit=crop', price:22000, city:'Jaipur',    state:'Rajasthan',   rating:4, description:'Family-friendly flat near schools, market, and public transport.', amenities:['Parking','WiFi','Power Backup'] },
  { id:9,  type:'Apartment', title:'Studio Apartment – IT Park', image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=280&fit=crop', price:15000, city:'Chennai',    state:'Tamil Nadu',  rating:4, description:'Smart studio apartment 5 min walk from IT corridor. Ideal for working professionals.', amenities:['WiFi','AC','Gym','24x7 Power'] },
  { id:10, type:'Hostel',    title:'Backpacker&apos;s Hostel Leh',       image:'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=280&fit=crop', price:4500,  city:'Leh',       state:'Ladakh',      rating:5, description:'Cozy mountain hostel with breathtaking Himalayan views and trekking support.', amenities:['WiFi','Meals','Trekking Info'] },
]

const TYPES = ['All', 'Apartment', 'Hostel', 'PG', 'Flat']

export default function Rentals() {
  const [filter, setFilter] = useState('All')

  const shown = useMemo(() =>
    filter === 'All' ? RENTALS : RENTALS.filter(r => r.type === filter),
  [filter])

  return (
    <>
      <Hero title="Find Your Perfect Rental" subtitle="Apartments, hostels, PGs, and flats for every budget across India." compact />

      <div className="container" style={{ paddingBottom:'5rem' }}>
        {/* Filter buttons */}
        <div className="rentals__filters" role="group" aria-label="Filter by type">
          {TYPES.map(t => (
            <button key={t}
              className={`rentals__filter-btn ${filter === t ? 'rentals__filter-btn--active' : ''}`}
              onClick={() => setFilter(t)}
            >
              {t === 'All' ? '🏠 All' : t}
            </button>
          ))}
        </div>

        <div style={{ marginBottom:'1.25rem' }}>
          <h2>Available Rentals <span style={{ fontSize:'1rem', fontWeight:500, color:'var(--text-2)' }}>({shown.length} listings)</span></h2>
        </div>

        <div className="rentals__grid">
          {shown.map(r => <RentalCard key={r.id} rental={r} />)}
        </div>
      </div>
    </>
  )
}
