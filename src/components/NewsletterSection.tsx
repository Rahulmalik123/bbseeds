import { useState, type FormEvent } from 'react'
import { ArrowIcon } from './icons'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="newsletter-flower">✿</div>
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" /> NOTES FROM THE GARDEN
        </div>
        <h2>A little more <em>green</em> in your inbox.</h2>
        <p>Growing tips, seasonal inspiration, and 10% off your first order.</p>
      </div>
      {subscribed ? (
        <div className="success-message" role="status">
          You’re on the list. Let’s grow something good! ✳
        </div>
      ) : (
        <form className="newsletter-form" onSubmit={subscribe}>
          <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button type="submit" aria-label="Subscribe">
            <ArrowIcon />
          </button>
          <span>NO SPAM, JUST GOOD THINGS.</span>
        </form>
      )}
    </section>
  )
}
