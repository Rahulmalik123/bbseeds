import { useEffect, useState } from 'react'

const testimonials = [
  {
    language: 'en',
    image: '/hero-field-sowing.jpg',
    imageAlt: 'Farmer sowing seeds in a green field',
    imageClass: 'testimonial-avatar-image--portrait',
    quote:
      '“Every growing season starts with a little hope. I planted a few seeds in my garden and enjoyed watching the first sprouts appear. Seeing them grow made my garden feel more colorful and gave me a reason to spend more time outdoors.”',
  },
  {
    language: 'hi',
    image: '/hero-farmers-planting.webp',
    imageAlt: 'Farmers planting seedlings in a field',
    imageClass: 'testimonial-avatar-image--farmers',
    quote:
      '“बीज बोने से लेकर पहली हरियाली देखने तक, हर कदम अच्छा लगा। पौधों को धीरे-धीरे बढ़ते देखना सुकून भरा अनुभव है। अब अपने बगीचे में थोड़ा और समय बिताना अच्छा लगता है।”',
  },
  {
    language: 'en',
    image: '/hero-seed-in-hand.jpg',
    imageAlt: 'A farmer holding seeds before planting',
    imageClass: 'testimonial-avatar-image--seeds',
    quote:
      '“I started with a few seeds in a small corner of my garden. Watching the plants grow day by day has been a lovely experience, and caring for them has become one of my favorite parts of the day.”',
  },
  {
    language: 'hi',
    image: '/hero-wheat-field.jpg',
    imageAlt: 'Growers standing in a wheat field',
    imageClass: 'testimonial-avatar-image--wheat',
    quote:
      '“अपने छोटे से बगीचे में नए पौधे लगाना अच्छा अनुभव रहा। हर दिन उनमें होने वाला बदलाव देखकर खुशी मिलती है और अब पौधों की देखभाल मेरी दिनचर्या का एक पसंदीदा हिस्सा बन गई है।”',
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTestimonial = testimonials[activeIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length)
    }, 6500)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-container">
        <header className="testimonials-heading">
          <span>Testimonials</span>
          <h2 id="testimonials-heading">What Our Growers Say About Us</h2>
        </header>
        <div className="testimonial-content">
          <button
            className="testimonial-arrow testimonial-previous"
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setActiveIndex(
                (index) => (index - 1 + testimonials.length) % testimonials.length,
              )
            }
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="testimonial-profile">
            <div className="testimonial-avatar">
              <img
                key={activeTestimonial.image}
                className={activeTestimonial.imageClass}
                src={activeTestimonial.image}
                alt={activeTestimonial.imageAlt}
              />
            </div>
            <p>Grower voice</p>
            <small>
              {activeTestimonial.language === 'hi' ? 'नमूना प्रतिक्रिया' : 'Sample testimonial'}
            </small>
          </div>
          <blockquote className="testimonial-quote" aria-live="polite" aria-atomic="true">
            <p key={activeTestimonial.quote} lang={activeTestimonial.language}>
              {activeTestimonial.quote}
            </p>
          </blockquote>
          <button
            className="testimonial-arrow testimonial-next"
            type="button"
            aria-label="Next testimonial"
            onClick={() => setActiveIndex((index) => (index + 1) % testimonials.length)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
