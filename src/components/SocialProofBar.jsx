import { STATS } from '../data/content'
import AnimatedCounter from './ui/AnimatedCounter'

export default function SocialProofBar() {
  return (
    <section className="bg-secondary py-10 border-y border-white/5">
      <div className="max-w-container mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <div key={i} className={`text-center ${i < STATS.length - 1 ? 'md:border-r md:border-white/10' : ''}`}>
            <div className="font-heading text-4xl md:text-5xl text-text-primary">
              {stat.display ? (
                <span>{stat.display}</span>
              ) : (
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              )}
            </div>
            <p className="mt-2 text-sm text-text-secondary tracking-wider uppercase font-mono">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
