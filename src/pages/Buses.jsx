import { useState, useMemo } from 'react'
import Hero from '../components/Hero'
import BusCard from '../components/BusCard'
import './Pages.css'

const BUSES = [
  { id:1,  busName:'Volvo Multi-Axle A/C',  busType:'AC Sleeper',   departure:'Delhi',     departureTime:'10:00 PM', arrival:'Agra',       arrivalTime:'04:00 AM', date:'2025-08-15', duration:'6 hrs',   price:599,  seats:5,  boarding:'ISBT Kashmere Gate', amenities:['WiFi','USB','Blanket','Water'] },
  { id:2,  busName:'Shatabdi Express',       busType:'AC Seater',   departure:'Mumbai',    departureTime:'08:00 PM', arrival:'Pune',       arrivalTime:'11:30 PM', date:'2025-08-15', duration:'3.5 hrs', price:399,  seats:12, boarding:'Dadar Bus Stand',    amenities:['A/C','Snacks','USB'] },
  { id:3,  busName:'Rajdhani Deluxe',        busType:'AC Sleeper',  departure:'Bangalore', departureTime:'09:00 PM', arrival:'Hyderabad',  arrivalTime:'05:30 AM', date:'2025-08-15', duration:'8.5 hrs', price:749,  seats:8,  boarding:'Majestic Bus Stand', amenities:['WiFi','Blanket','USB','Pillow'] },
  { id:4,  busName:'Supreme Travels',        busType:'Non-AC',      departure:'Kolkata',   departureTime:'06:00 PM', arrival:'Ranchi',     arrivalTime:'01:00 AM', date:'2025-08-15', duration:'7 hrs',   price:299,  seats:15, boarding:'Esplanade',          amenities:['Water','Charging'] },
  { id:5,  busName:'Golden Eagle Premium',   busType:'AC Seater',   departure:'Jaipur',    departureTime:'07:00 PM', arrival:'Udaipur',    arrivalTime:'12:00 AM', date:'2025-08-15', duration:'5 hrs',   price:549,  seats:4,  boarding:'Sindhi Camp',        amenities:['WiFi','A/C','Snacks','USB'] },
  { id:6,  busName:'Comfort Coach',          busType:'AC Sleeper',  departure:'Chennai',   departureTime:'08:30 PM', arrival:'Bangalore',  arrivalTime:'04:00 AM', date:'2025-08-15', duration:'7.5 hrs', price:679,  seats:10, boarding:'CMBT',               amenities:['WiFi','Blanket','Water'] },
  { id:7,  busName:'Himalayan Express',      busType:'AC Seater',   departure:'Delhi',     departureTime:'07:30 PM', arrival:'Chandigarh', arrivalTime:'12:00 AM', date:'2025-08-15', duration:'4.5 hrs', price:450,  seats:18, boarding:'Kashmere Gate',      amenities:['A/C','USB','Water'] },
  { id:8,  busName:'Deccan Queen',           busType:'Non-AC Sleeper', departure:'Hyderabad', departureTime:'09:30 PM', arrival:'Nagpur', arrivalTime:'06:00 AM', date:'2025-08-15', duration:'8.5 hrs', price:399,  seats:6,  boarding:'Mahatma Gandhi Bus Stand', amenities:['Blanket','Water'] },
  { id:9,  busName:'Kerala Fast Express',    busType:'AC Sleeper',  departure:'Kochi',     departureTime:'10:30 PM', arrival:'Trivandrum', arrivalTime:'05:30 AM', date:'2025-08-15', duration:'7 hrs',   price:620,  seats:9,  boarding:'KSRTC Bus Stand',   amenities:['WiFi','USB','Blanket','Pillow'] },
]

const CITIES = [...new Set(BUSES.flatMap(b => [b.departure, b.arrival]))].sort()

export default function Buses() {
  const [from, setFrom] = useState('')
  const [to, setTo]     = useState('')

  const filtered = useMemo(() => {
    if (!from && !to) return BUSES
    return BUSES.filter(b =>
      (!from || b.departure === from) &&
      (!to   || b.arrival   === to)
    )
  }, [from, to])

  const handleReset = () => { setFrom(''); setTo('') }

  return (
    <>
      <Hero title="Book Bus Tickets" subtitle="Travel comfortably across India on 500+ routes." compact />

      <div className="container" style={{ paddingBottom:'5rem' }}>
        {/* Search */}
        <div className="buses__search">
          <h3 style={{ marginBottom:'1.25rem' }}>🔍 Search Buses</h3>
          <div className="buses__form">
            <div className="form-group">
              <label htmlFor="b-from">From City</label>
              <select id="b-from" value={from} onChange={e => setFrom(e.target.value)}>
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="b-to">To City</label>
              <select id="b-to" value={to} onChange={e => setTo(e.target.value)}>
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" defaultValue="2025-08-15" />
            </div>
            <div style={{ display:'flex', gap:'.75rem' }}>
              <button className="btn btn-primary" style={{ alignSelf:'flex-end', height:'48px' }}>Search</button>
              <button className="btn btn-secondary" style={{ alignSelf:'flex-end', height:'48px' }} onClick={handleReset}>Reset</button>
            </div>
          </div>
        </div>

        <div style={{ marginBottom:'1.25rem' }}>
          <h2>Available Buses <span style={{ fontSize:'1rem', fontWeight:500, color:'var(--text-2)' }}>({filtered.length} found)</span></h2>
        </div>

        {filtered.length > 0 ? (
          <div className="buses__grid">
            {filtered.map(b => <BusCard key={b.id} bus={b} />)}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🚌</div>
            <h3>No buses found</h3>
            <p>Try selecting different cities or <button className="btn btn-outline btn-sm" onClick={handleReset}>reset filters</button></p>
          </div>
        )}
      </div>
    </>
  )
}
