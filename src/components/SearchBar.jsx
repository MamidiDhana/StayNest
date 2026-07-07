import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './SearchBar.css'

const TABS = [
  { id: 'hotels',  label: '🏨 Hotels',  path: '/hotels' },
  { id: 'buses',   label: '🚌 Buses',   path: '/buses' },
  { id: 'rentals', label: '🏠 Rentals', path: '/rentals' },
]

export default function SearchBar({ onSearch }) {
  const [tab, setTab]         = useState('hotels')
  const [dest, setDest]       = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests]   = useState('1')
  const navigate = useNavigate()
  const today    = new Date().toISOString().split('T')[0]

  const handleSubmit = e => {
    e.preventDefault()
    const params = { destination: dest, checkIn, checkOut, guests, type: tab }
    if (onSearch) { onSearch(params); return }
    const found = TABS.find(t => t.id === tab)
    navigate(found.path, { state: params })
  }

  return (
    <div className="sb">
      {/* Tabs */}
      <div className="sb__tabs">
        {TABS.map(({ id, label }) => (
          <button key={id} type="button"
            className={`sb__tab ${tab === id ? 'sb__tab--active' : ''}`}
            onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {/* Form */}
      <form className="sb__form" onSubmit={handleSubmit}>
        <div className="sb__field">
          <label className="sb__label" htmlFor="sb-dest">📍 Destination</label>
          <input id="sb-dest" type="text" className="sb__input" placeholder="Where are you going?"
            value={dest} onChange={e => setDest(e.target.value)} autoComplete="off" />
        </div>
        <div className="sb__sep" aria-hidden="true"/>
        <div className="sb__field">
          <label className="sb__label" htmlFor="sb-in">📅 Check-in</label>
          <input id="sb-in" type="date" className="sb__input" min={today}
            value={checkIn} onChange={e => setCheckIn(e.target.value)} />
        </div>
        <div className="sb__sep" aria-hidden="true"/>
        <div className="sb__field">
          <label className="sb__label" htmlFor="sb-out">📅 Check-out</label>
          <input id="sb-out" type="date" className="sb__input" min={checkIn||today}
            value={checkOut} onChange={e => setCheckOut(e.target.value)} />
        </div>
        <div className="sb__sep" aria-hidden="true"/>
        <div className="sb__field sb__field--sm">
          <label className="sb__label" htmlFor="sb-guests">👥 Guests</label>
          <input id="sb-guests" type="number" className="sb__input" min="1" max="20"
            value={guests} onChange={e => setGuests(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-accent sb__btn">🔍 Search</button>
      </form>
    </div>
  )
}
