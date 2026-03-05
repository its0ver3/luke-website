import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PHILOSOPHY } from '../data/content'

export default function Philosophy() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const wordsRef = useRef([])

  useEffect(() => {
    // Word-by-word reveal using IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          wordsRef.current.forEach((el, i) => {
            if (el) {
              setTimeout(() => {
                el.style.opacity = '1'
              }, i * 80)
            }
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    // Parallax on texture background (desktop only)
    ScrollTrigger.matchMedia({
      '(min-width: 768px)': function () {
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        }
      },
    })

    return () => observer.disconnect()
  }, [])

  const words = PHILOSOPHY.text.split(' ')

  return (
    <section ref={sectionRef} className="relative py-32 md:py-40 bg-secondary overflow-hidden">
      {/* Texture background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: 'url(/luke-fitness-website/images/texture.jpg)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wider leading-snug text-text-primary">
          {words.map((word, i) => {
            const isHighlight = PHILOSOPHY.highlight.split(' ').includes(word.replace(/[^a-zA-Z]/g, ''))
            return (
              <span
                key={i}
                ref={(el) => (wordsRef.current[i] = el)}
                className={`inline-block mr-[0.3em] transition-opacity duration-500 ${isHighlight ? 'text-accent' : ''}`}
                style={{ opacity: 0.15 }}
              >
                {word}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
