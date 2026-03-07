import { User } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { FEATURE_ROWS } from '../data/content'

function FeatureRow({ headline, description, image, imagePosition }) {
  const ref = useReveal()
  const isLeft = imagePosition === 'left'

  const imageBlock = (
    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-secondary">
      {image ? (
        <img src={image} alt={headline} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-secondary border border-white/5 rounded-lg">
          <User className="w-16 h-16 text-text-muted" />
        </div>
      )}
    </div>
  )

  const textBlock = (
    <div className="flex flex-col justify-center">
      <h3 className="font-heading text-4xl md:text-5xl tracking-wider text-text-primary">
        {headline}
      </h3>
      <p className="mt-4 text-text-secondary text-lg leading-relaxed">
        {description}
      </p>
    </div>
  )

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
      {isLeft ? (
        <>
          <div className="reveal-left">{imageBlock}</div>
          <div className="reveal-up">{textBlock}</div>
        </>
      ) : (
        <>
          <div className="reveal-up">{textBlock}</div>
          <div className="reveal-up">{imageBlock}</div>
        </>
      )}
    </div>
  )
}

export default function FeatureRows() {
  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 lg:px-12 space-y-24 md:space-y-32">
        {FEATURE_ROWS.map((row, i) => (
          <FeatureRow key={i} {...row} />
        ))}
      </div>
    </section>
  )
}
