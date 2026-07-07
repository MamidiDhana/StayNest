import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Card.css'

function Stars({ rating }) {
  const full = Math.floor(rating)
  return (
    <div className="hc__stars" aria-label={`${rating} stars`}>
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`hc__star${i > full ? ' hc__star--e' : ''}`}>★</span>
      ))}
    </div>
  )
}

export default function HotelCard({ hotel }) {
  const [wished, setWished] = useState(false)
  const navigate = useNavigate()

  const book = () => navigate('/booking', { state: { itemName: hotel.title, price: hotel.pricePerNight, type: 'Hotel' } })

  return (
    <article className="card">
      <div className="hc__img">
        <img src={hotel.thumbnail} alt={hotel.title} loading="lazy"
          onError={e => { e.target.src = `https://picsum.photos/seed/${hotel.id}/400/260` }} />
        <div className="hc__price">₹{hotel.pricePerNight?.toLocaleString('en-IN')}</div>
        {hotel.discountPercentage > 5 && (
          <div className="hc__discount">-{Math.round(hotel.discountPercentage)}%</div>
        )}
        <button className="hc__wish" onClick={e => { e.stopPropagation(); setWished(p=>!p) }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}>
          {wished ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="hc__body">
        <div className="hc__meta">
          <span className="hc__cat">{hotel.category}</span>
          <div style={{ display:'flex', alignItems:'center' }}>
            <Stars rating={hotel.rating} />
            <span className="hc__rating-num">{hotel.rating}</span>
          </div>
        </div>
        <h3 className="hc__title">{hotel.title}</h3>
        <p className="hc__desc">{hotel.description}</p>
        <p className="hc__reviews">{hotel.reviewCount} reviews</p>
        <div className="hc__foot">
          <div className="hc__pinfo">
            <span className="hc__plabel">Starts from</span>
            <span className="hc__pval">₹{hotel.pricePerNight?.toLocaleString('en-IN')}<span className="hc__pnight">/night</span></span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={book}>Book Now</button>
        </div>
      </div>
    </article>
  )
}
