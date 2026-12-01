import { useEffect, useState } from 'react'

export function ValuesStrip() {
  const qualityMessages = [
    {
      heading: 'Advanced Testing & Quality Assurance',
      text: 'All our seeds are tested in certified laboratories to ensure high quality, purity, and better yield for farmers.',
    },
    {
      heading: 'उन्नत परीक्षण और गुणवत्ता आश्वासन',
      text: 'हमारे सभी बीज प्रमाणित प्रयोगशालाओं में जाँचे जाते हैं ताकि किसानों को उच्च गुणवत्ता, शुद्धता और बेहतर पैदावार मिले।',
    },
  ]
  const [activeMessage, setActiveMessage] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % qualityMessages.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  const message = qualityMessages[activeMessage]

  return (
    <section className="quality-section" aria-labelledby="quality-heading">
      <div className="quality-content">
        <div className="quality-heading" key={activeMessage}>
          <h2 id="quality-heading">{message.heading}</h2>
          <p>{message.text}</p>
        </div>
        <div className="quality-gallery" aria-label="Seed testing and quality assurance">
          <div className="quality-gallery-track">
            {[
              ['/lab-images/germination-closeup.jpg', 'Seed germination test under laboratory inspection'],
              ['/lab-images/germination-chamber.jpg', 'Seed germination testing chamber'],
              ['/lab-images/germination-test.jpg', 'Seed germination and viability testing'],
              ['/lab-images/seed-testing-lab.png', 'Certified seed testing laboratory'],
              ['/lab-images/icar-seed-lab.jpg', 'Agricultural seed laboratory facility'],
              ['/lab-images/testing-seed-starch.jpg', 'Seed starch quality testing'],
            ].concat([
              ['/lab-images/germination-closeup.jpg', 'Seed germination test under laboratory inspection'],
              ['/lab-images/germination-chamber.jpg', 'Seed germination testing chamber'],
              ['/lab-images/germination-test.jpg', 'Seed germination and viability testing'],
              ['/lab-images/seed-testing-lab.png', 'Certified seed testing laboratory'],
              ['/lab-images/icar-seed-lab.jpg', 'Agricultural seed laboratory facility'],
              ['/lab-images/testing-seed-starch.jpg', 'Seed starch quality testing'],
            ]).map(([src, alt], index) => (
              <figure key={`${src}-${index}`}>
                <img src={src} alt={alt} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
