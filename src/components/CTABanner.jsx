import { CTA } from '../data/content'
import Button from './ui/Button'
import useReveal from '../hooks/useReveal'

export default function CTABanner() {
  const revealRef = useReveal()

  return (
    <section
      id="cta"
      className="relative bg-accent py-24 md:py-32"
      style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 100%, 0 100%)' }}
    >
      <div ref={revealRef} className="max-w-container mx-auto px-6 lg:px-12 text-center">
        <h2 className="reveal-up font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider text-primary">
          {CTA.headline}
        </h2>
        <p className="reveal-up mt-6 text-lg md:text-xl text-primary/70 max-w-2xl mx-auto">
          {CTA.subtext}
        </p>
        <div className="reveal-up mt-10">
          <Button variant="inverted">{CTA.cta}</Button>
        </div>
      </div>
    </section>
  )
}
