import { User } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import SectionTitle from './ui/SectionTitle'
import { TRANSFORMATIONS } from '../data/content'

export default function TransformationGallery() {
  const ref = useReveal()

  return (
    <section ref={ref} id="results" className="bg-secondary py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="reveal-up">
          <SectionTitle title="REAL TRANSFORMATIONS" subtitle="Results speak louder than promises." />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRANSFORMATIONS.map((item) => (
            <div
              key={item.id}
              className="reveal-up aspect-[3/4] rounded-lg overflow-hidden bg-primary border border-white/5"
            >
              {item.image ? (
                <img src={item.image} alt={item.alt} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                  <User className="w-16 h-16 text-text-muted" />
                  <span className="text-text-muted text-sm font-mono">Coming Soon</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
