import useReveal from '../hooks/useReveal'
import { ABOUT_LUKE } from '../data/content'

export default function ValueProposition() {
  const ref = useReveal()

  return (
    <section ref={ref} className="bg-accent py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="text-center mb-10 reveal-up">
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider text-white">
            {ABOUT_LUKE.title}
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {ABOUT_LUKE.paragraphs.map((paragraph, i) => (
            <p key={i} className="reveal-up text-lg md:text-xl leading-relaxed text-white/90">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
