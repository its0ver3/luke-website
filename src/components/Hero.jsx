import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ChevronDown, Play } from 'lucide-react'
import { HERO } from '../data/content'
import Button from './ui/Button'

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ['.hero-headline', '.hero-subtext', '.hero-video', '.hero-cta', '.hero-chevron'],
        { y: 40, opacity: 0, duration: 0.4, delay: 0.15, ease: 'power3.out' }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-hero flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(241,30,33,0.25) 0%, #0A0A0A 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="hero-headline font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider text-text-primary leading-[0.95]">
          {HERO.headline}
        </h1>
        <p className="hero-subtext mt-6 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
          {HERO.subtext}
        </p>

        {/* Video Embed Area */}
        <div className="hero-video mt-10 max-w-3xl mx-auto">
          {HERO.videoUrl ? (
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <iframe
                src={HERO.videoUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Coaching video"
              />
            </div>
          ) : (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary/60 border border-white/5 flex items-center justify-center cursor-pointer group">
              <div className="w-20 h-20 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              </div>
              <span className="absolute bottom-6 text-text-muted text-sm font-mono">Video coming soon</span>
            </div>
          )}
        </div>

        <div className="hero-cta mt-10">
          <Button href="#apply">{HERO.cta}</Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-chevron absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-text-secondary" />
      </div>
    </section>
  )
}
