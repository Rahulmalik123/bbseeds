import { useEffect, useState } from 'react'

const testimonials = [
  {
    language: 'en',
    image:
      'https://t4.ftcdn.net/jpg/15/75/48/63/360_F_1575486374_1z8JVX4Mew3g7qkLIydsJu1YiRI49SE1.jpg',
    imageAlt: 'Farmer portrait in agricultural field',
    imageClass: 'testimonial-avatar-image--seeds',
    quote:
      '“Using Bhalsi Brother Seeds paddy varieties gave my nursery strong, uniform seedlings from the very first week. The crop stand remained healthy throughout the season and delivered a dependable harvest.”',
  },
  {
    language: 'hi',
    image:
      'https://img.magnific.com/free-photo/indian-farmer-sugarcane-field_23-2151996287.jpg?semt=ais_hybrid&w=740&q=80',
    imageAlt: 'Indian farmer standing in green field',
    imageClass: 'testimonial-avatar-image--seeds',
    quote:
      '“भलसी ब्रदर सीड्स के गेहूँ (DBW 187) के बीज बोने से अंकुरण बहुत बढ़िया रहा। पौधों की बढ़वार एक समान हुई और बालियाँ भी अच्छी भरीं, जिससे पैदावार उम्मीद से बेहतर मिली।”',
  },
  {
    language: 'en',
    image:
      'https://static.vecteezy.com/system/resources/thumbnails/055/153/327/small/portrait-of-a-farmer-with-crop-over-shoulder-in-a-lush-green-field-free-photo.jpeg',
    imageAlt: 'Portrait of a farmer in a lush green field',
    imageClass: 'testimonial-avatar-image--seeds',
    quote:
      '“We switched to BBS wheat and paddy seeds last season and noticed clear improvement in germination and grain quality. Having lab-tested seeds and timely guidance from their team made all the difference.”',
  },
  {
    language: 'hi',
    image: '/seed-packets/image%20copy%203.png',
    imageAlt: 'Farmer holding Bhalsi Brother Seeds wheat seed bag',
    imageClass: 'testimonial-avatar-image--seeds',
    quote:
      '“धान (Pusa Basmati 1121) और गेहूँ दोनों फसलों के लिए हमने भलसी ब्रदर सीड्स के प्रमाणित बीज चुने। शुद्धता और मजबूत कल्लों की वजह से इस बार कटाई के समय बहुत संतोषजनक नतीजे मिले।”',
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
    <section
      className="grid min-h-[75vh] items-center bg-[linear-gradient(rgba(10,15,11,0.78),rgba(10,15,11,0.82)),url('/hero-wheat-field.jpg')] bg-cover bg-[position:center_55%] px-[6%] pt-12 pb-[52px] text-white md:bg-fixed md:px-[4%] md:pt-[66px] md:pb-[78px]"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <header className="mb-6 text-center md:mb-[46px]">
          <span className="mb-2 block text-[13px] font-medium tracking-[0.4px] text-white md:text-[17px]">
            Testimonials
          </span>
          <h2
            id="testimonials-heading"
            className="m-0 font-display text-[24px] leading-[1.18] font-normal text-white md:text-[clamp(24px,3vw,34px)] md:leading-[1.15]"
          >
            What Our Growers Say About Us
          </h2>
        </header>
        <div className="grid min-h-[260px] grid-cols-[28px_minmax(0,1fr)_28px] items-center gap-x-2 gap-y-5 md:min-h-[220px] md:grid-cols-[36px_220px_minmax(0,1fr)_36px] md:gap-[clamp(16px,2vw,28px)]">
          <button
            className="col-start-1 row-start-2 grid h-7 w-7 cursor-pointer place-items-center self-center border-0 bg-transparent p-0 text-white transition-all duration-180 hover:scale-[1.12] hover:text-gold-wash focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:col-start-1 md:row-start-1 md:h-11 md:w-11"
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setActiveIndex(
                (index) => (index - 1 + testimonials.length) % testimonials.length,
              )
            }
          >
            <svg
              className="h-5 w-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] md:h-7 md:w-7"
              aria-hidden="true"
              viewBox="0 0 24 24"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="col-start-2 row-start-1 w-full self-start text-center md:col-start-2 md:row-start-1">
            <div className="testimonial-avatar mx-auto mb-3.5 h-[106px] w-[94px] overflow-hidden rounded-[999px] bg-photo-placeholder-soft md:h-[140px] md:w-[114px]">
              <img
                key={activeTestimonial.image}
                className={`${activeTestimonial.imageClass} block h-full w-full object-cover`}
                src={activeTestimonial.image}
                alt={activeTestimonial.imageAlt}
              />
            </div>
            <p className="m-0 font-display text-[15px] font-bold text-white md:text-[18px]">
              Grower voice
            </p>
            <small className="mt-1 block text-[12px] text-white/80 md:text-[13px]">
              {activeTestimonial.language === 'hi' ? 'नमूना प्रतिक्रिया' : 'Sample testimonial'}
            </small>
          </div>
          <blockquote
            className="col-start-2 row-start-2 m-0 text-center md:col-start-3 md:row-start-1 md:text-left"
            aria-live="polite"
            aria-atomic="true"
          >
            <p
              className="m-0 text-[15px] leading-[1.55] font-normal text-white md:text-[clamp(19px,2.2vw,24px)] md:leading-[1.45]"
              key={activeTestimonial.quote}
              lang={activeTestimonial.language}
            >
              {activeTestimonial.quote}
            </p>
          </blockquote>
          <button
            className="col-start-3 row-start-2 grid h-7 w-7 cursor-pointer place-items-center self-center border-0 bg-transparent p-0 text-white transition-all duration-180 hover:scale-[1.12] hover:text-gold-wash focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:col-start-4 md:row-start-1 md:h-11 md:w-11"
            type="button"
            aria-label="Next testimonial"
            onClick={() => setActiveIndex((index) => (index + 1) % testimonials.length)}
          >
            <svg
              className="h-5 w-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] md:h-7 md:w-7"
              aria-hidden="true"
              viewBox="0 0 24 24"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
