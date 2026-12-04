import { useEffect, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { getDistricts, getStates } from 'india-location-kit'

type ProductEnquiryFormProps = {
  productName: string
}

type ToastState = {
  type: 'loading' | 'success' | 'error'
  message: string
} | null

const RECIPIENT_EMAIL = 'priyankagoyat6724@gmail.com'
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const INDIAN_STATES = getStates()

export function ProductEnquiryForm({ productName }: ProductEnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState<ToastState>(null)
  const [selectedState, setSelectedState] = useState('')
  const [district, setDistrict] = useState('')
  const districtOptions = selectedState
    ? getDistricts(selectedState)
    : []

  useEffect(() => {
    if (!toast || toast.type === 'loading') return

    const timer = window.setTimeout(() => {
      setToast(null)
    }, 4500)

    return () => window.clearTimeout(timer)
  }, [toast])

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setToast({
        type: 'error',
        message: 'EmailJS credentials are missing. Please configure environment variables.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const farmerName = String(formData.get('farmerName') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const stateCode = String(formData.get('state') ?? '')
    const state = INDIAN_STATES.find((stateOption) => stateOption.code === stateCode)?.name ?? ''
    const message = String(formData.get('message') ?? '').trim()

    setIsSubmitting(true)
    setToast({ type: 'loading', message: 'Sending your enquiry...' })

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: RECIPIENT_EMAIL,
          title: productName,
          product: productName,
          name: farmerName,
          phone: `+91 ${phone}`,
          email,
          state,
          district: district.trim(),
          message: message || 'N/A',
          time: new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
          from_name: farmerName,
          reply_to: email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      )

      form.reset()
      setSelectedState('')
      setDistrict('')
      setToast({
        type: 'success',
        message: 'Enquiry sent successfully! Our team will contact you soon.',
      })
    } catch {
      setToast({
        type: 'error',
        message: 'Failed to send enquiry. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="border-t border-border bg-section px-[6%] py-11 md:px-[9%] md:py-[68px]"
      aria-labelledby="product-enquiry-title"
    >
      <div className="mx-auto max-w-[780px]">
        <div className="mb-6 md:mb-[30px]">
          <h2
            id="product-enquiry-title"
            className="mt-0 mb-2 font-display text-[24px] leading-[1.18] font-normal text-ink md:text-[clamp(32px,4vw,46px)]"
          >
            Send an Enquiry
          </h2>
          <p className="m-0 text-[13.5px] leading-[1.55] text-muted md:text-[14px]">
            Share your details and product question with our team.
          </p>
        </div>
        <form className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-4 md:gap-x-[18px]" onSubmit={submitEnquiry}>
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-name">
              Farmer / Contact Name <span className="text-[#c0392b]" aria-hidden="true">*</span>
            </label>
            <small className="text-[11.5px] text-muted md:text-[12px]" id="farmer-name-hint">
              Please enter your legal name.
            </small>
            <input
              id="farmer-name"
              className="w-full rounded-[4px] border border-border bg-white px-3.5 py-3 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:text-[13px]"
              name="farmerName"
              autoComplete="name"
              placeholder="Enter your contact name"
              aria-describedby="farmer-name-hint"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-phone">
              Phone Number <span className="text-[#c0392b]" aria-hidden="true">*</span>
            </label>
            <small className="text-[11.5px] text-muted md:text-[12px]" id="farmer-phone-hint">
              Enter a 10-digit mobile number.
            </small>
            <div className="flex items-stretch">
              <span
                className="rounded-l-[4px] border border-r-0 border-border bg-[#f5f6f7] px-2.5 py-3 text-[14px] text-muted md:text-[13px]"
                aria-hidden="true"
              >
                +91
              </span>
              <input
                id="farmer-phone"
                className="min-w-0 w-full rounded-r-[4px] rounded-l-none border border-border bg-white px-3.5 py-3 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:text-[13px]"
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
          <div className="flex flex-col gap-1.5 md:col-span-full">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-email">
              Email Address <span className="text-[#c0392b]" aria-hidden="true">*</span>
            </label>
            <input
              id="farmer-email"
              className="w-full rounded-[4px] border border-border bg-white px-3.5 py-3 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:text-[13px]"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-state">
              State <span className="text-[#c0392b]" aria-hidden="true">*</span>
            </label>
            <select
              id="farmer-state"
              className="w-full appearance-none rounded-[4px] border border-border bg-white bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23746749%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_14px_center] bg-no-repeat px-3.5 py-3 pr-9 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:text-[13px]"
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
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-district">
              District <span className="text-[#c0392b]" aria-hidden="true">*</span>
            </label>
            <select
              id="farmer-district"
              className="w-full appearance-none rounded-[4px] border border-border bg-white bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23746749%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_14px_center] bg-no-repeat px-3.5 py-3 pr-9 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted-soft md:text-[13px]"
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
          <div className="flex flex-col gap-1.5 md:col-span-full">
            <label className="text-[13px] font-bold text-ink md:text-[13px]" htmlFor="farmer-message">
              Message
            </label>
            <textarea
              id="farmer-message"
              className="min-h-[112px] w-full resize-y rounded-[4px] border border-border bg-white px-3.5 py-3 text-[14px] text-ink outline-none focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:text-[13px]"
              name="message"
              rows={4}
              placeholder="Send us a message"
            />
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-4 md:col-span-full">
            <small className="text-[12px] text-muted">
              <span className="text-[#c0392b]" aria-hidden="true">*</span> Required fields
            </small>
            <button
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-[19px] border border-[#009f55] bg-[#009f55] px-[18px] text-[13px] font-bold tracking-[0.2px] text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#087c47] hover:bg-[#087c47] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 md:text-[12px]"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
      {toast && (
        <div
          className={`fixed right-5 bottom-5 z-[1100] flex max-w-[min(380px,calc(100vw-32px))] items-center justify-between gap-3 rounded-[10px] px-4 py-3 text-[14px] leading-[1.4] font-semibold text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] ${
            toast.type === 'loading'
              ? 'bg-[#2f353b]'
              : toast.type === 'success'
                ? 'bg-[#087c47]'
                : 'bg-[#b91c1c]'
          }`}
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <span>{toast.message}</span>
          {toast.type !== 'loading' && (
            <button
              type="button"
              className="cursor-pointer border-0 bg-transparent px-1 text-[20px] leading-none text-inherit"
              aria-label="Close notification"
              onClick={() => setToast(null)}
            >
              ×
            </button>
          )}
        </div>
      )}
    </section>
  )
}
