import { Monitor, Dumbbell, ClipboardList } from 'lucide-react'
import { SERVICES } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import useReveal from '../hooks/useReveal'

const iconMap = { Monitor, Dumbbell, ClipboardList }

export default function Services() {
  const revealRef = useReveal()

  const handleLearnMore = (e) => {
    e.preventDefault()
    const el = document.querySelector('#cta')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-24 md:py-32 bg-primary">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <SectionTitle title="WHAT I DO" subtitle="Three ways to work with me — pick what fits your life." />

        <div ref={revealRef} className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <div
                key={i}
                className="reveal-up group bg-secondary rounded-2xl p-8 border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-b-accent hover:border-b-2"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading text-2xl tracking-wider text-text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-mono text-3xl text-accent font-medium">{service.price}</span>
                  <span className="text-text-muted font-mono text-sm">{service.period}</span>
                </div>
                <a
                  href="#cta"
                  onClick={handleLearnMore}
                  className="font-heading text-sm tracking-[0.2em] text-accent hover:text-accent-hover transition-colors"
                >
                  LEARN MORE &rarr;
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
