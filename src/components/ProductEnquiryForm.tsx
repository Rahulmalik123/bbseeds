import { useState, type FormEvent } from 'react'
import { getDistricts, getStates } from 'india-location-kit'

type ProductEnquiryFormProps = {
  productName: string
}

const ENQUIRY_ENDPOINT = 'https://formsubmit.co/ajax/bhalsibrotherseeds0075@gmail.com'
const INDIAN_STATES = getStates()

export function ProductEnquiryForm({ productName }: ProductEnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [district, setDistrict] = useState('')
  const districtOptions = selectedState
    ? getDistricts(selectedState)
    : []

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const farmerName = String(formData.get('farmerName') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const stateCode = String(formData.get('state') ?? '')
    const state = INDIAN_STATES.find((stateOption) => stateOption.code === stateCode)?.name ?? ''
    const message = String(formData.get('message') ?? '').trim()

    setIsSubmitting(true)
    setSubmissionStatus('')

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Seed product enquiry - ${productName}`,
          _replyto: email,
          _template: 'table',
          Product: productName,
          Name: farmerName,
          Phone: `+91 ${phone}`,
          Email: email,
          State: state,
          District: district.trim(),
          Message: message || 'N/A',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit enquiry')
      }

      form.reset()
      setSelectedState('')
      setDistrict('')
      setSubmissionStatus(
        'Thank you! Your enquiry has been sent directly to our team. We will contact you soon.',
      )
    } catch {
      setSubmissionStatus(
        'Could not send your enquiry right now. Please try again or call us at +91 82770-00075.',
      )
    } finally {
      setIsSubmitting(false)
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
            <button className="button product-enquiry-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
          </div>
        </form>
        {submissionStatus && (
          <p className="product-enquiry-status" role="status">
            {submissionStatus}
          </p>
        )}
      </div>
    </section>
  )
}
