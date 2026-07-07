import { useState, useRef, useEffect } from 'react'
import './FAQ.css'

const FAQS = [
  { q: 'How do I book a hotel or rental on RentPar?', a: 'Search your destination, pick dates, browse listings, and click "Book Now". A quick form will confirm your reservation instantly.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major cards (Visa, Mastercard, RuPay), UPI (GPay, PhonePe, Paytm), net banking, and mobile wallets — all secured by 256-bit SSL.' },
  { q: 'Can I cancel or modify my booking?', a: 'Yes. Cancellations up to 48 hours before check-in receive a full refund. Modifications are allowed up to 24 hours prior. Refunds process within 5–7 business days.' },
  { q: 'Are the prices inclusive of taxes?', a: 'Base prices are shown on listings. All applicable GST and service charges are displayed transparently on the checkout page — no hidden fees.' },
  { q: 'How do I reach customer support?', a: 'Our team is available 24/7 via phone (+91 9876 543 210), email (support@rentpar.com), or live chat. Average response is under 2 minutes on chat.' },
  { q: 'Do you offer group or corporate bookings?', a: 'Absolutely. We offer discounted group rates and dedicated account managers for corporate clients. Email corporate@rentpar.com for a custom quote.' },
  { q: 'Are the rental properties verified?', a: 'Every property is manually verified — we check ownership documents, photos, and amenities. Verified guest reviews help you book with confidence.' },
  { q: 'Can I list my property on RentPar?', a: 'Yes! List for free. Visit the "List Your Property" page or email host@rentpar.com and our onboarding team will set you up quickly.' },
]

function FAQItem({ item, index, isOpen, onToggle }) {
  const bodyRef = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    setHeight(isOpen ? bodyRef.current?.scrollHeight ?? 0 : 0)
  }, [isOpen])

  return (
    <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
      <button
        className="faq-q"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        aria-controls={`faq-p-${index}`}
      >
        <span className="faq-q__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
        <span>{item.q}</span>
      </button>
      <div id={`faq-p-${index}`} className="faq-a" style={{ height }} aria-hidden={!isOpen}>
        <div ref={bodyRef} className="faq-a__inner"><p>{item.a}</p></div>
      </div>
    </div>
  )
}

export default function FAQ({ faqs = FAQS }) {
  const [open, setOpen] = useState(null)
  const toggle = i => setOpen(p => p === i ? null : i)

  return (
    <section className="faq section-sm">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">💬 FAQ</div>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about booking with RentPar.</p>
        </div>
        <div className="faq__list">
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} index={i} isOpen={open === i} onToggle={toggle} />
          ))}
        </div>
      </div>
    </section>
  )
}
