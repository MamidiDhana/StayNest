import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import './Pages.css'

const INIT = { name:'', email:'', phone:'', guests:'1', checkIn:'', checkOut:'', destination:'', roomType:'standard' }

function genRef() { return Math.random().toString(36).substring(2,10).toUpperCase() }

export default function Booking() {
  const { state } = useLocation()
  const [form, setForm]       = useState({
    ...INIT,
    destination: state?.destination || '',
    checkIn:     state?.checkIn     || '',
  })
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [ref] = useState(genRef)

  const validate = () => {
    const e = {}
    if (!form.name.trim())         e.name        = 'Full name is required.'
    if (!form.email.trim())        e.email       = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.phone.trim())        e.phone       = 'Phone is required.'
    if (!form.checkIn)             e.checkIn     = 'Check-in date is required.'
    if (!form.checkOut)            e.checkOut    = 'Check-out date is required.'
    if (!form.destination.trim())  e.destination = 'Destination is required.'
    return e
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  const today = new Date().toISOString().split('T')[0]

  const nights = form.checkIn && form.checkOut
    ? Math.max(0, Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000))
    : 0

  const basePrice = state?.price ?? 4999
  const total     = basePrice * Math.max(nights, 1)

  const Field = ({ name, label, type = 'text', placeholder, min }) => (
    <div className="booking__group">
      <label htmlFor={`bk-${name}`}>{label} *</label>
      <input id={`bk-${name}`} type={type} name={name} value={form[name]}
        onChange={handleChange} placeholder={placeholder} min={min}
        style={errors[name] ? { borderColor:'var(--error)' } : {}} />
      {errors[name] && <span style={{ fontSize:'.775rem', color:'var(--error)', marginTop:'.15rem' }}>{errors[name]}</span>}
    </div>
  )

  return (
    <>
      <Hero title="Complete Your Booking" subtitle="Fast, secure, and instant confirmation." compact />
      <div className="container">
        <div className="booking__layout">

          {/* Form */}
          <div className="booking__form-card">
            {submitted ? (
              <div className="booking__success">
                <div className="booking__success-icon" aria-hidden="true">✓</div>
                <h2>Booking Confirmed! 🎉</h2>
                <p>Your reservation has been received and is being processed.</p>
                <p className="booking__email-note">
                  A confirmation has been sent to <strong>{form.email || 'your email'}</strong>.
                </p>
                <p>Booking Reference:<span className="booking__ref"># {ref}</span></p>
                <button className="btn btn-primary btn-lg" style={{ marginTop:'1.5rem' }} onClick={() => { setSubmitted(false); setForm(INIT) }}>
                  Make Another Booking
                </button>
              </div>
            ) : (
              <>
                <h2>Your Details</h2>
                <p>Fill in your information to confirm the reservation.</p>
                <form className="booking__form" onSubmit={handleSubmit} noValidate>
                  <div className="booking__row">
                    <Field name="name"  label="Full Name"  placeholder="Rajesh Kumar" />
                    <Field name="email" label="Email" type="email" placeholder="you@email.com" />
                  </div>
                  <div className="booking__row">
                    <Field name="phone"  label="Phone Number" type="tel" placeholder="+91 9876543210" />
                    <div className="booking__group">
                      <label htmlFor="bk-guests">Guests *</label>
                      <input id="bk-guests" type="number" name="guests" value={form.guests} min="1" max="20" onChange={handleChange} />
                    </div>
                  </div>
                  <div className="booking__row">
                    <Field name="checkIn"  label="Check-in Date"  type="date" min={today} />
                    <Field name="checkOut" label="Check-out Date" type="date" min={form.checkIn || today} />
                  </div>
                  <div className="booking__row">
                    <Field name="destination" label="Destination" placeholder="e.g. Goa, Mumbai…" />
                    <div className="booking__group">
                      <label htmlFor="bk-room">Room / Service Type *</label>
                      <select id="bk-room" name="roomType" value={form.roomType} onChange={handleChange}>
                        <option value="standard">Standard Room</option>
                        <option value="deluxe">Deluxe Room</option>
                        <option value="suite">Suite</option>
                        <option value="penthouse">Penthouse</option>
                        <option value="bus-seat">Bus – Seater</option>
                        <option value="bus-sleeper">Bus – Sleeper</option>
                        <option value="rental">Rental Property</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-full booking__submit">
                    Confirm Booking →
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Summary */}
          <aside className="booking__summary" aria-label="Booking summary">
            <h3>Booking Summary</h3>
            {[
              ['Service', state?.type || 'Hotel'],
              ['Property', state?.itemName || '—'],
              ['Destination', form.destination || '—'],
              ['Check-in', form.checkIn || '—'],
              ['Check-out', form.checkOut || '—'],
              ['Guests', `${form.guests} person${form.guests > 1 ? 's' : ''}`],
              ['Room / Service', form.roomType],
              ['Nights', nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : '—'],
            ].map(([k, v]) => (
              <div key={k} className="booking__sum-item">
                <span>{k}</span><span>{v}</span>
              </div>
            ))}
            <div className="booking__sum-total">
              <span>Estimated Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="booking__trust">
              {['🔒 Secure payment', '✅ Instant confirmation', '📞 24/7 support', '↩️ Free cancellation'].map(t => (
                <div key={t} className="booking__trust-item"><span>{t}</span></div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
