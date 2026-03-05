import { ABOUT } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function About() {
  const revealRef = useReveal()

  return (
    <section id="about" className="py-24 md:py-32 bg-secondary">
      <div ref={revealRef} className="max-w-container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Image - 2/5 */}
          <div className="reveal-left md:col-span-2 order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-accent-soft">
              <img
                src={ABOUT.image}
                alt="Luke Harnell - Personal Trainer"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/30" />
            </div>
          </div>

          {/* Text - 3/5 */}
          <div className="reveal-up md:col-span-3 order-1 md:order-2">
            <span className="font-mono text-sm text-accent tracking-wider">{ABOUT.label}</span>
            <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider text-text-primary mt-3 mb-8">
              {ABOUT.name}
            </h2>
            {ABOUT.bio.map((p, i) => (
              <p key={i} className="text-text-secondary leading-relaxed mb-4 text-lg">
                {p}
              </p>
            ))}

            {/* Credential pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {ABOUT.credentials.map((cred) => (
                <span
                  key={cred}
                  className="px-4 py-2 rounded-full border border-accent/30 text-accent font-mono text-sm tracking-wider"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
