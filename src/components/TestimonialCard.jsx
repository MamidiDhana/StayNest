import './Card.css'

export default function TestimonialCard({ testimonial }) {
  const { text, name, role, rating = 5, trip } = testimonial
  return (
    <article className="tc">
      <div className="tc__stars" aria-label={`${rating} stars`}>
        {[1,2,3,4,5].map(i => <span key={i} className="tc__star" style={{ opacity: i <= rating ? 1 : .25 }}>★</span>)}
      </div>
      <blockquote className="tc__text">{text}</blockquote>
      <div className="tc__author">
        <div className="tc__avatar" aria-hidden="true">{name.charAt(0)}</div>
        <div className="tc__info">
          <p className="tc__name">{name}</p>
          <p className="tc__role">{role}</p>
          {trip && <p className="tc__trip">✈️ {trip}</p>}
        </div>
      </div>
    </article>
  )
}
