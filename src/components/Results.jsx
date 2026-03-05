import { Quote } from 'lucide-react'
import { TESTIMONIALS, RESULTS_STATS } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import AnimatedCounter from './ui/AnimatedCounter'
import useReveal from '../hooks/useReveal'

export default function Results() {
  const revealRef = useReveal()

  return (
    <section id="results" className="py-24 md:py-32 bg-primary">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <SectionTitle
          title="REAL RESULTS"
          subtitle="Don't take my word for it — hear from the people who've done the work."
        />

        {/* Testimonials */}
        <div ref={revealRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="reveal-up min-w-[300px] md:min-w-0 snap-center bg-secondary rounded-2xl p-8 border-l-4 border-accent flex-shrink-0"
            >
              <Quote className="w-8 h-8 text-accent/30 mb-4" />
              <p className="text-text-secondary leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="font-heading text-lg tracking-wider text-text-primary">{t.name}</p>
            </div>
          ))}
        </div>

        {/* Results Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {RESULTS_STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-4xl md:text-5xl text-accent">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </div>
              <p className="mt-2 text-sm text-text-secondary tracking-wider uppercase font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
