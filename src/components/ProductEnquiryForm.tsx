import { useState, type FormEvent } from 'react'
import { getDistricts, getStates } from 'india-location-kit'

type ProductEnquiryFormProps = {
  productName: string
}

const ENQUIRY_EMAIL = 'bhalsibrotherseeds0075@gmail.com'
const INDIAN_STATES = getStates()

export function ProductEnquiryForm({ productName }: ProductEnquiryFormProps) {
  const [emailUrl, setEmailUrl] = useState('')
  const [submissionStatus, setSubmissionStatus] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [district, setDistrict] = useState('')
  const districtOptions = selectedState
    ? getDistricts(selectedState)
    : []

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const enquiryLines = [
      'Seed product enquiry',
      `Product: ${productName}`,
      `Farmer / Contact Name: ${formData.get('farmerName')}`,
      `Email: ${formData.get('email')}`,
      `Phone number: +91 ${formData.get('phone')}`,
    ]
    const stateCode = String(formData.get('state') ?? '')
    const state = INDIAN_STATES.find((stateOption) => stateOption.code === stateCode)?.name ?? ''
    const message = String(formData.get('message') ?? '').trim()
    if (state) enquiryLines.push(`State: ${state}`)
    if (district.trim()) enquiryLines.push(`District: ${district.trim()}`)
    if (message) enquiryLines.push(`Message: ${message}`)

    const enquiry = enquiryLines.join('\n')
    const subject = `Seed product enquiry - ${productName}`
    const url = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiry)}`

    setEmailUrl(url)
    const emailWindow = window.open(url, '_blank')
    if (emailWindow) {
      emailWindow.opener = null
      setSubmissionStatus('Email app opened with your enquiry addressed to our team. Press Send to deliver it.')
    } else {
      setSubmissionStatus('Pop-up blocked. Use the link below to open your email app.')
    }
  }

  return (
    <section className="product-enquiry-section" aria-labelledby="product-enquiry-title">
      <div className="product-enquiry-container">
        <div className="product-enquiry-heading">
          <h2 id="product-enquiry-title">Send an Enquiry</h2>
          <p>Share your details and product question with our team.</p>
        </div>
        <form className="product-enquiry-form" onSubmit={submitEnquiry}>
          <div className="product-enquiry-field">
            <label htmlFor="farmer-name">
              Farmer / Contact Name <span aria-hidden="true">*</span>
            </label>
            <small id="farmer-name-hint">Please enter your legal name.</small>
            <input
              id="farmer-name"
              name="farmerName"
              autoComplete="name"
              placeholder="Enter your contact name"
              aria-describedby="farmer-name-hint"
              required
            />
          </div>
          <div className="product-enquiry-field">
            <label htmlFor="farmer-phone">
              Phone Number <span aria-hidden="true">*</span>
            </label>
            <small id="farmer-phone-hint">Enter a 10-digit mobile number.</small>
            <div className="product-enquiry-phone">
              <span className="product-enquiry-phone-prefix" aria-hidden="true">+91</span>
              <input
                id="farmer-phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="numeric"
                placeholder="Enter your phone number"
                maxLength={10}
                pattern="[0-9]{10}"
                aria-describedby="farmer-phone-hint"
                required
              />
            </div>
          </div>
          <div className="product-enquiry-field full-width">
            <label htmlFor="farmer-email">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="farmer-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              required
            />
          </div>
          <div className="product-enquiry-field">
            <label htmlFor="farmer-state">
              State <span aria-hidden="true">*</span>
            </label>
            <select
              id="farmer-state"
              name="state"
              autoComplete="address-level1"
              required
              value={selectedState}
              onChange={(event) => {
                setSelectedState(event.currentTarget.value)
                setDistrict('')
              }}
            >
              <option value="">Select State...</option>
              {INDIAN_STATES.map((state) => (
                <option key={state.code} value={state.code}>{state.name}</option>
              ))}
            </select>
          </div>
          <div className="product-enquiry-field">
            <label htmlFor="farmer-district">
              District <span aria-hidden="true">*</span>
            </label>
            <select
              id="farmer-district"
              name="district"
              value={district}
              onChange={(event) => setDistrict(event.currentTarget.value)}
              required
              disabled={!selectedState}
            >
              <option value="">
                {selectedState ? 'Select District...' : 'Please select state'}
              </option>
              {districtOptions.map((districtOption) => (
                <option key={districtOption.code} value={districtOption.name}>
                  {districtOption.name}
                </option>
              ))}
            </select>
          </div>
          <div className="product-enquiry-field full-width">
            <label htmlFor="farmer-message">Message</label>
            <textarea id="farmer-message" name="message" rows={4} placeholder="Send us a message" />
          </div>
          <div className="product-enquiry-footer">
            <small><span aria-hidden="true">*</span> Required fields</small>
            <button className="button product-enquiry-submit" type="submit">
              Submit
            </button>
          </div>
        </form>
        {submissionStatus && (
          <p className="product-enquiry-status" role="status">
            {submissionStatus}{' '}
            {emailUrl && (
              <a href={emailUrl}>
                Continue to Email
              </a>
            )}
          </p>
        )}
      </div>
    </section>
  )
}
