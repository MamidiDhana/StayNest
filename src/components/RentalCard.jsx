import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Card.css'

export default function RentalCard({ rental }) {
  const [wished, setWished] = useState(false)
  const navigate = useNavigate()
  const book = () => navigate('/booking', { state: { itemName: rental.title, price: rental.price, type: 'Rental', destination: `${rental.city}, ${rental.state}` } })

  return (
    <article className="card">
      <div className="rc__img">
        <img src={rental.image} alt={rental.title} loading="lazy"
          onError={e => { e.target.src = `https://picsum.photos/seed/r${rental.id}/400/260` }} />
        <span className="rc__badge">{rental.type}</span>
        <button className="rc__wish" onClick={e => { e.stopPropagation(); setWished(p=>!p) }}
          aria-label={wished ? 'Remove' : 'Save'}>
          {wished ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="rc__body">
        <h3 className="rc__title">{rental.title}</h3>
        <div className="rc__loc"><span className="rc__loc-icon">📍</span><span>{rental.city}, {rental.state}</span></div>
        <div style={{ display:'flex', alignItems:'center' }}>
          <div className="rc__stars">{[1,2,3,4,5].map(i => <span key={i} className={`rc__star${i > rental.rating ? ' rc__star--e' : ''}`}>★</span>)}</div>
          <span className="rc__rnum">{rental.rating}/5</span>
        </div>
        <p className="rc__desc">{rental.description}</p>
        {rental.amenities?.length > 0 && (
          <div className="rc__amenities">{rental.amenities.slice(0,4).map(a => <span key={a} className="rc__amenity">{a}</span>)}</div>
        )}
        <div className="rc__foot">
          <div className="rc__price">
            <span className="rc__pval">₹{rental.price.toLocaleString('en-IN')}</span>
            <span className="rc__plabel">/month</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={book}>Book Now</button>
        </div>
      </div>
    </article>
  )
}
