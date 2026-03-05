import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'
import { HERO } from '../data/content'
import Button from './ui/Button'

export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-headline', { y: 60, opacity: 0, duration: 1, delay: 0.3 })
        .from('.hero-subtext', { y: 40, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-cta', { y: 30, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.hero-chevron', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')

      // Parallax on desktop only
      ScrollTrigger.matchMedia({
        '(min-width: 768px)': function () {
          gsap.to(bgRef.current, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-hero flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO.image})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/30" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="hero-headline font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider text-text-primary leading-[0.95]">
          {HERO.headline}
        </h1>
        <p className="hero-subtext mt-6 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
          {HERO.subtext}
        </p>
        <div className="hero-cta mt-10">
          <Button>{HERO.cta}</Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-chevron absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-text-secondary" />
      </div>
    </section>
  )
}
