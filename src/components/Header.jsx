import { useEffect, useState } from 'react'
import { SocialList, ClLink } from './ui.jsx'

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  {
    label: 'Products',
    href: '#products',
    children: [
      { label: 'uPVC Windows', href: '#p-upvc-windows' },
      { label: 'uPVC Doors', href: '#p-upvc-doors' },
      { label: 'Sliding Windows', href: '#p-sliding-windows' },
      { label: 'Casement Windows', href: '#p-casement-windows' },
      { label: 'Tilt & Turn Windows', href: '#p-tilt-turn-windows' },
      { label: 'Fixed Windows', href: '#p-fixed-windows' },
      { label: 'French Doors', href: '#p-french-doors' },
      { label: 'Sliding Doors', href: '#p-sliding-doors' },
    ],
  },
  {
    label: 'Applications',
    href: '#applications',
    children: [
      { label: 'Residential', href: '#a-residential' },
      { label: 'Apartments & Villas', href: '#a-apartments-villas' },
      { label: 'Commercial Buildings', href: '#a-commercial-buildings' },
      { label: 'Offices', href: '#a-offices' },
      { label: 'Hotels & Hospitality', href: '#a-hotels-hospitality' },
      { label: 'Schools & Institutions', href: '#a-schools-institutions' },
      { label: 'Renovation & Replacement', href: '#a-renovation-replacement' },
    ],
  },
  { label: 'Why Winduar', href: '#about-values' },
  { label: 'FAQs', href: '#faqs' },
]

const EMAIL_TO = 'winduar.ind@gmail.com'
const WHATSAPP_NUMBER = '919301956677'

export default function Header() {
  const [shrink, setShrink] = useState(false)
  const [open, setOpen] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [enquirySent, setEnquirySent] = useState(false)
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null)
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', siteDetails: '', address: '', measurements: '' })
  // which dropdown is expanded (mobile / click); null = all closed
  const [drop, setDrop] = useState(null)

  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = () => {
    setOpen(false)
    setDrop(null)
  }

  const openEnquiry = (event) => {
    if (event) event.preventDefault()
    setEnquirySent(false)
    setSubmittedEnquiry(null)
    setEnquiry({ name: '', phone: '', siteDetails: '', address: '', measurements: '' })
    setEnquiryOpen(true)
  }

  const closeEnquiry = () => {
    setEnquiryOpen(false)
    setEnquirySent(false)
  }

  const handleEnquiryChange = (field) => (event) => {
    setEnquiry((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const submitEnquiry = (event) => {
    event.preventDefault()
    setSubmittedEnquiry(enquiry)
    setEnquirySent(true)
    setEnquiry({ name: '', phone: '', siteDetails: '', address: '', measurements: '' })
  }

  const whatsappMessage = submittedEnquiry
    ? [
      `Name: ${submittedEnquiry.name}`,
      `Phone No.: ${submittedEnquiry.phone}`,
      `Site Details: ${submittedEnquiry.siteDetails}`,
      `Address: ${submittedEnquiry.address}`,
      `Measurements: ${submittedEnquiry.measurements}`,
    ].join('\n')
    : ''

  return (
    <>
      <div className="top-info-bar">
        <div className="container top-info-inner">
          <a href="tel:+919301956677" aria-label="Call Winduar">
            <i className="fa fa-phone" aria-hidden="true" /> +91-9301956677
          </a>
          <a href={`mailto:${EMAIL_TO}`} aria-label="Email Winduar">
            <i className="fa fa-envelope-o" aria-hidden="true" /> {EMAIL_TO}
          </a>
        </div>
      </div>

      <div id="menu-wrap" className={shrink ? 'shrink' : ''}>
        <div className="container">
          <div className="sixteen columns">
            <a className="logo" href="#home" aria-label="Winduar — home">
              <img src="/winduar-logo.png" alt="Winduar — Optimising Resources" width="172" height="80" />
            </a>
            <div className="menu-collapser">
              <div
                className="collapse-button"
                role="button"
                tabIndex={0}
                aria-label="Toggle navigation"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                onKeyDown={(e) => e.key === 'Enter' && setOpen((o) => !o)}
              >
                <span className="icon-bar" />
                <span className="icon-bar" />
                <span className="icon-bar" />
              </div>
            </div>
            <ul className={open ? 'slimmenu open' : 'slimmenu'}>
              {NAV.map((item) => (
                <li
                  key={item.label}
                  className={item.children ? `has-sub${drop === item.label ? ' expanded' : ''}` : ''}
                  onMouseEnter={() => item.children && setDrop(item.label)}
                  onMouseLeave={() => item.children && setDrop(null)}
                >
                  {item.children ? (
                    <>
                      {/* Desktop: hover/focus opens the panel.
                          Mobile: the button toggles it. */}
                      <a
                        href={item.href}
                        className="scroll"
                        aria-haspopup="true"
                        aria-expanded={drop === item.label}
                        onClick={closeAll}
                      >
                        {item.label}
                        <i className="fa fa-angle-down nav-caret" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        className="sub-toggle"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={drop === item.label}
                        onClick={(e) => {
                          e.preventDefault()
                          setDrop((d) => (d === item.label ? null : item.label))
                        }}
                      >
                        <i className="fa fa-angle-down" aria-hidden="true" />
                      </button>
                      <ul className="sub-menu">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <a className="scroll" href={c.href} onClick={closeAll}>
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <a
                      className="scroll"
                      href={item.href}
                      onClick={closeAll}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <a
              className="whatsapp-nav-link"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              aria-label="Chat with Winduar on WhatsApp at +91 93019 56677"
              title="Chat with Winduar on WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa fa-whatsapp" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div id="home">
        {/* Single static hero — no slider. */}
        <div
          className="banner"
          style={{ backgroundImage: "url('/hero.jpg')" }}
          role="img"
          aria-label="Modern house with large glazed sliding doors and floor-to-ceiling windows"
        />
        <div className="just_pattern" />

        <div className="big-text enter">
          <span>uPVC windows &amp; doors</span>
        </div>

        <div className="small-text">
          {/* <ClLink href="#products" hover="products">products</ClLink>{' '} */}
          <button type="button" className="inline-enquiry-btn" onClick={openEnquiry}>Enquire Now</button>
        </div>

        <div className="social-top">
          <SocialList className="list-social" />
        </div>

        <a className="scroll" href="#about">
          <div className="scroll-btn" />
        </a>
      </div>

      {enquiryOpen && (
        <div className="enquiry-modal-backdrop" onClick={closeEnquiry}>
          <div className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="enquiry-close" aria-label="Close enquiry form" onClick={closeEnquiry}>
              ×
            </button>
            <div className="enquiry-head">
              <h3 id="enquiry-title">Enquire Now</h3>
            </div>

            {enquirySent ? (
              <div className="enquiry-success" role="status">
                <p>Your enquiry is ready. Choose Email or WhatsApp below, then press Send in the app to deliver it.</p>
                <a
                  className="enquiry-submit enquiry-contact-link"
                  href={`mailto:${EMAIL_TO}?subject=${encodeURIComponent('New Enquiry from Website')}&body=${encodeURIComponent(whatsappMessage)}`}
                >
                  Email details
                </a>
                <a
                  className="enquiry-submit enquiry-contact-link"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp details
                </a>
                <button type="button" className="enquiry-submit" onClick={closeEnquiry}>Close</button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={submitEnquiry}>
                <div className="field-row">
                  <label>
                    Name
                    <input type="text" value={enquiry.name} onChange={handleEnquiryChange('name')} maxLength={100} required />
                  </label>
                </div>
                <div className="field-row two-up">
                  <label>
                    Phone No.
                    <input type="tel" value={enquiry.phone} onChange={handleEnquiryChange('phone')} maxLength={30} required />
                  </label>
                </div>
                <div className="field-row">
                  <label>
                    Site Details
                    <textarea rows="3" value={enquiry.siteDetails} onChange={handleEnquiryChange('siteDetails')} maxLength={700} required />
                  </label>
                </div>
                <div className="field-row">
                  <label>
                    Address
                    <textarea rows="3" value={enquiry.address} onChange={handleEnquiryChange('address')} maxLength={700} required />
                  </label>
                </div>
                <div className="field-row">
                  <label>
                    Measurements
                    <textarea rows="3" value={enquiry.measurements} onChange={handleEnquiryChange('measurements')} maxLength={700} required />
                  </label>
                </div>
                <button type="submit" className="enquiry-submit">Continue</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
