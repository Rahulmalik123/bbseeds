import { ArrowIcon } from './icons'

export function GardenBanner() {
  return (
    <section className="garden-banner" id="journal">
      <div
        className="garden-banner-photo"
        role="img"
        aria-label="A flourishing garden in warm late afternoon light"
      />
      <div className="garden-banner-copy">
        <span className="banner-kicker">A NOTE FROM THE GARDEN</span>
        <h2>Make room<br />for <em>wonder.</em></h2>
        <p>Good gardens don’t happen overnight. They happen one tiny, hopeful seed at a time.</p>
        <a className="button button-light" href="#newsletter">
          Read our journal <ArrowIcon />
        </a>
      </div>
      <span className="banner-flower">✳</span>
    </section>
  )
}
