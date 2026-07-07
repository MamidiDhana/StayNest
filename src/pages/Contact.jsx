import { useState } from 'react'
import Hero from '../components/Hero'
import './Pages.css'

const INIT = { name:'', email:'', subject:'', message:'' }

export default function Contact() {
  const [form, setForm]         = useState(INIT)
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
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
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 700)
  }

  const Field = ({ name, label, multiline }) => (
    <div className="contact__group">
      <label htmlFor={`ct-${name}`}>{label} *</label>
      {multiline
        ? <textarea id={`ct-${name}`} name={name} value={form[name]} onChange={handleChange} rows={5} style={errors[name] ? { borderColor:'var(--error)' } : {}} />
        : <input   id={`ct-${name}`} name={name} value={form[name]} onChange={handleChange} type={name === 'email' ? 'email' : 'text'} style={errors[name] ? { borderColor:'var(--error)' } : {}} />
      }
      {errors[name] && <span style={{ fontSize:'.775rem', color:'var(--error)', marginTop:'.15rem' }}>{errors[name]}</span>}
    </div>
  )

  return (
    <>
      <Hero title="Get in Touch" subtitle="We'd love to hear from you. Our team responds within 24 hours." compact />

      <div className="container">
        <div className="contact__layout">

          {/* Form */}
          <div className="contact__form-card">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon" aria-hidden="true">✓</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We&apos;ll get back to you within 24 hours.</p>
                <button className="btn btn-primary" style={{ marginTop:'1.5rem' }} onClick={() => { setSubmitted(false); setForm(INIT) }}>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h2>Send Us a Message</h2>
                <form className="contact__form" onSubmit={handleSubmit} noValidate>
                  <Field name="name"    label="Your Name" />
                  <Field name="email"   label="Email Address" />
                  <Field name="subject" label="Subject" />
                  <Field name="message" label="Message" multiline />
                  <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                    {loading ? 'Sending…' : 'Send Message →'}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Info */}
          <aside className="contact__info">
            <h2>Contact Details</h2>
            {[
              { icon:'📞', title:'Phone', lines:[ '+91 9876 543 210', 'Available 24/7' ], href:'tel:+919876543210' },
              { icon:'📧', title:'Email', lines:[ 'support@rentpar.com', 'Response within 24 hrs' ], href:'mailto:support@rentpar.com' },
              { icon:'📍', title:'Address', lines:[ 'RentPar Headquarters', '123 Business District', 'Mumbai, Maharashtra 400001' ] },
              { icon:'🕐', title:'Business Hours', lines:[ 'Mon–Fri: 9 AM – 6 PM', 'Sat: 10 AM – 4 PM', 'Sun: Closed' ] },
            ].map(({ icon, title, lines, href }) => (
              <div key={title} className="contact__info-card">
                <div className="contact__info-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                {lines.map((l, i) =>
                  href && i === 0
                    ? <p key={i}><a href={href}>{l}</a></p>
                    : <p key={i}>{l}</p>
                )}
              </div>
            ))}
            <div className="contact__social">
              <h3>Follow Us</h3>
              <div className="contact__social-btns">
                {[['f','Facebook'],['𝕏','Twitter'],['▲','Instagram'],['in','LinkedIn']].map(([icon,label])=>(
                  <a key={label} href="#" className="contact__social-btn" aria-label={label}>{icon}</a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Map placeholder */}
        <div className="contact__map">
          <h2>Find Us</h2>
          <div className="contact__map-placeholder" aria-label="Map placeholder">
            <div className="contact__map-icon" aria-hidden="true">📍</div>
            <p>Mumbai, Maharashtra, India</p>
            <small>Interactive Google Map loads here in production</small>
          </div>
        </div>
      </div>
    </>
  )
}
