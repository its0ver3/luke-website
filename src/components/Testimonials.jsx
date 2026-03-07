import { useState, useEffect, useCallback } from 'react'
import { Star, User, ChevronLeft, ChevronRight } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import SectionTitle from './ui/SectionTitle'
import { TESTIMONIALS } from '../data/content'

function TestimonialCard({ name, quote, image, rating, result }) {
  return (
    <div className="bg-secondary border border-white/5 rounded-lg p-8 flex flex-col h-full border-l-4 border-l-accent">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full overflow-hidden bg-primary flex items-center justify-center flex-shrink-0">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <User className="w-7 h-7 text-text-muted" />
          )}
        </div>
        <div>
          <p className="font-heading text-xl tracking-wide text-text-primary">{name}</p>
          <div className="flex gap-0.5 mt-1">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>
        </div>
      </div>

      <p className="text-text-secondary leading-relaxed flex-1">"{quote}"</p>

      {result && (
        <div className="mt-6 pt-4 border-t border-white/5">
          <span className="font-heading text-accent tracking-wider text-sm">{result}</span>
        </div>
      )}
    </div>
  )
}

export default function Testimonials() {
  const ref = useReveal()
  const [current, setCurrent] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    if (!isMobile) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [isMobile, next])

  return (
    <section ref={ref} id="testimonials" className="bg-primary py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="reveal-up">
          <SectionTitle title="WHAT CLIENTS SAY" subtitle="Don't take my word for it." />
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 reveal-up">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden reveal-up">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-1">
                  <TestimonialCard {...t} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-6">
            <button onClick={prev} className="p-2 text-text-secondary hover:text-text-primary transition-colors" aria-label="Previous">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-accent' : 'bg-text-muted'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 text-text-secondary hover:text-text-primary transition-colors" aria-label="Next">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
