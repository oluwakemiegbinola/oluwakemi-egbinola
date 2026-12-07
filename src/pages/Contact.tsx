
import { useState, type FormEvent } from 'react'
import Header from '../components/Header'
import { QRCodeSVG } from 'qrcode.react'
import CursorTrail from '../components/CursorTrail'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    services: [] as string[],
    budget: '',
    deadline: '',
    details: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const services = ['Website', 'Ecommerce', 'Web App', 'Splash Page', 'Other']

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }
  <CursorTrail />

  const whatsappNumber = '2348105969681'
  const whatsappLink = `https://wa.me/${whatsappNumber}`

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setSuccess(false)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const responseText = await response.text()

console.log('Server status:', response.status)
console.log('Server response:', responseText)

let result

try {
  result = JSON.parse(responseText)
} catch {
  throw new Error(
    `Server returned an invalid response. Status: ${response.status}`
  )
}

if (!response.ok) {
  throw new Error(result.error || 'Unable to send your message.')
}

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.')
      }

      setSuccess(true)
      setMessage('Your project request has been sent successfully! Thank you for reaching out.')

      setForm({
        name: '',
        email: '',
        organization: '',
        role: '',
        services: [],
        budget: '',
        deadline: '',
        details: '',
      })
    } catch (error) {
      setSuccess(false)
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact-page-wrapper">
      <Header />

      <section className="contact-page">
        <div className="form-label">0_INQUIRY_FORM</div>

        <div className="form-container">
          <p className="intro">
            Interested in working with me? I'd love to hear a bit more about your
            project! Fill out the form below and I'll get back to you as soon as
            possible.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="section">
              <h2 className="section-title">ABOUT YOU</h2>

              <div className="fields-grid">
                <div className="field">
                  <label>YOUR NAME</label>
                  <input
                    type="text"
                    placeholder="What should I call you?"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label>YOUR EMAIL ADDRESS</label>
                  <input
                    type="email"
                    placeholder="How I'll contact you"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label>YOUR ORGANIZATION</label>
                  <input
                    type="text"
                    placeholder="What company are you with?"
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                  />
                </div>

                <div className="field">
                  <label>YOUR ROLE</label>
                  <input
                    type="text"
                    placeholder="Are you the client?"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="section">
              <h2 className="section-title">ABOUT THE PROJECT</h2>

              <div className="field full">
                <label>WHAT DEVELOPMENT SERVICES DO YOU NEED?</label>

                <div className="service-chips">
                  {services.map((service) => (
                    <button
                      key={service}
                      type="button"
                      className={`chip ${
                        form.services.includes(service) ? 'active' : ''
                      }`}
                      onClick={() => toggleService(service)}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fields-grid">
                <div className="field">
                  <label>PROJECT BUDGET</label>

                  <select
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                  >
                    <option value="">Select allocation</option>
                    <option value="<5k">Under $5k</option>
                    <option value="5-15k">$5k – $15k</option>
                    <option value="15-40k">$15k – $40k</option>
                    <option value="40k+">$40k+</option>
                  </select>
                </div>

                <div className="field">
                  <label>TARGET DEADLINE</label>

                  <input
                    type="text"
                    placeholder="When do you need this?"
                    value={form.deadline}
                    onChange={(e) =>
                      setForm({ ...form, deadline: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="field full">
                <label>PROJECT DETAILS</label>

                <textarea
                  rows={5}
                  placeholder="Tell me about the project, goals, and any constraints..."
                  value={form.details}
                  onChange={(e) =>
                    setForm({ ...form, details: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {message && (
              <p
                role="status"
                style={{
                  color: success ? 'green' : 'red',
                  marginBottom: '16px',
                }}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'SENDING REQUEST...' : 'SEND PROJECT REQUEST'}
            </button>
          </form>
        </div>

        <aside className="direct-contact">
          <p className="connection">CONNECTION 869.05.532</p>
          <p className="you-can-also">YOU CAN ALSO</p>
          <p className="contact-me">CONTACT ME DIRECTLY</p>

          <div className="links">
            <a href="mailto:oluwakemiegbinola@gmail.com">EMAIL</a>

            <a
              href="https://www.linkedin.com/in/oluwakemi-egbinola-222792127/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN
            </a>

            <a
              href="https://github.com/oluwakemiegbinola"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB
            </a>
          </div>

          <div className="home-whatsapp-qr">
            <div className="home-whatsapp-qr-content">
              <h4>LET'S CONNECT</h4>
              <p>Scan to start a conversation with me on WhatsApp.</p>

              <a href={whatsappLink} target="_blank" rel="noreferrer">
                CHAT WITH ME ON WHATSAPP ↗
              </a>
            </div>

            <div className="home-whatsapp-qr-image">
              <QRCodeSVG
                value={whatsappLink}
                size={170}
                bgColor="#ffffff"
                fgColor="#10110f"
                level="H"
                includeMargin
              />
            </div>
          </div>
        </aside>

        
      </section>
    </div>
  )
}
