import useReveal from '../hooks/useReveal'

const SERVICES = [
  {
    name: '1-ON-1 COACHING',
    price: '$199',
    period: '/month',
    features: [
      'Customized training program',
      'Weekly check-ins & adjustments',
      'Video form reviews',
      '24/7 messaging support',
    ],
  },
  {
    name: 'NUTRITION CONSULT',
    price: '$149',
    period: '/month',
    features: [
      'Personalized macro targets',
      'Flexible meal guidance',
      'Bi-weekly progress reviews',
      'Ongoing email support',
    ],
  },
  {
    name: 'FULL PACKAGE',
    price: '$299',
    period: '/month',
    features: [
      'Everything in 1-on-1 Coaching',
      'Everything in Nutrition Consult',
      'Priority response times',
      'Monthly strategy calls',
    ],
    highlighted: true,
  },
]

export default function Services() {
  const ref = useReveal()

  return (
    <section ref={ref} id="services" className="bg-primary py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="text-center mb-14 reveal-up">
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider text-text-primary">
            SERVICES
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Choose the plan that fits your goals. All plans include a free introductory consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className={`reveal-up rounded-xl p-8 flex flex-col ${
                service.highlighted
                  ? 'bg-accent text-white ring-2 ring-accent'
                  : 'bg-secondary border border-white/5 text-text-primary'
              }`}
            >
              <h3 className="font-heading text-2xl tracking-wider">{service.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading text-5xl">{service.price}</span>
                <span className={service.highlighted ? 'text-white/70' : 'text-text-muted'}>
                  {service.period}
                </span>
              </div>
              <ul className="mt-8 space-y-3 flex-1">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                      service.highlighted ? 'bg-white' : 'bg-accent'
                    }`} />
                    <span className={service.highlighted ? 'text-white/90' : 'text-text-secondary'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#apply"
                className={`mt-8 block text-center font-heading tracking-wider py-3 rounded-lg transition-colors ${
                  service.highlighted
                    ? 'bg-white text-accent hover:bg-white/90'
                    : 'bg-accent text-white hover:bg-accent/90'
                }`}
              >
                GET STARTED
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
