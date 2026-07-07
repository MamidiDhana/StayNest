import { useNavigate } from 'react-router-dom'
import './Card.css'

export default function BusCard({ bus }) {
  const navigate = useNavigate()
  const book = () => navigate('/booking', { state: { itemName: `${bus.busName} · ${bus.departure}→${bus.arrival}`, price: bus.price, type: 'Bus', checkIn: bus.date } })
  const low = bus.seats <= 5

  return (
    <article className="card bc">
      <div className="bc__head">
        <h3 className="bc__name">{bus.busName}</h3>
        <span className="bc__type">{bus.busType}</span>
      </div>

      <div className="bc__route">
        <div className="bc__city">
          <span className="bc__time">{bus.departureTime}</span>
          <span className="bc__cname">{bus.departure}</span>
        </div>
        <div className="bc__arrow" aria-hidden="true">
          <div className="bc__arrow-line">
            <span className="bc__dot"/><span className="bc__dash"/><span className="bc__head-arrow">▶</span>
          </div>
          <span className="bc__dur">{bus.duration}</span>
        </div>
        <div className="bc__city" style={{ textAlign:'right' }}>
          <span className="bc__time">{bus.arrivalTime}</span>
          <span className="bc__cname">{bus.arrival}</span>
        </div>
      </div>

      <div className="bc__details">
        <div className="bc__detail"><span className="bc__dlabel">Date</span><span className="bc__dval">{bus.date}</span></div>
        <div className="bc__detail"><span className="bc__dlabel">Price</span><span className="bc__dval bc__dval--price">₹{bus.price.toLocaleString('en-IN')}</span></div>
        <div className="bc__detail"><span className="bc__dlabel">Seats Left</span><span className={`bc__dval ${low ? 'bc__dval--low' : 'bc__dval--ok'}`}>{low ? `⚠ ${bus.seats}` : `✓ ${bus.seats}`}</span></div>
        <div className="bc__detail"><span className="bc__dlabel">Boarding</span><span className="bc__dval">{bus.boarding}</span></div>
      </div>

      <div className="bc__foot">
        <div className="bc__amenities">
          {bus.amenities?.map(a => <span key={a} className="bc__amenity">{a}</span>)}
        </div>
        <button className="btn btn-primary btn-sm" onClick={book}>Book Now</button>
      </div>
    </article>
  )
}
