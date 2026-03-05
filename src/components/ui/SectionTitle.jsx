export default function SectionTitle({ title, subtitle, light = false }) {
  return (
    <div className="text-center mb-16">
      <h2 className={`font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider ${light ? 'text-primary' : 'text-text-primary'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg max-w-2xl mx-auto ${light ? 'text-primary/70' : 'text-text-secondary'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
