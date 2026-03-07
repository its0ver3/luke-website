import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { APPLICATION_FORM } from '../data/content'

export default function ApplicationForm() {
  const ref = useReveal()
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const formData = new FormData(e.target)

    try {
      const res = await fetch(APPLICATION_FORM.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setSubmitted(true)
      }
    } catch {
      // Silently handle — user can retry
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section ref={ref} id="apply" className="bg-secondary py-20 md:py-28">
      <div className="max-w-2xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12 reveal-up">
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl tracking-wider text-text-primary">
            {APPLICATION_FORM.headline}
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            {APPLICATION_FORM.subtext}
          </p>
        </div>

        {submitted ? (
          <div className="reveal-up text-center py-16">
            <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
            <p className="font-heading text-2xl tracking-wider text-text-primary">
              {APPLICATION_FORM.successMessage}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="reveal-up space-y-6 bg-primary border border-white/5 rounded-lg p-8 md:p-10"
          >
            {APPLICATION_FORM.fields.map((field) => {
              const id = `form-${field.name}`

              if (field.type === 'select') {
                return (
                  <div key={field.name}>
                    <label htmlFor={id} className="block font-heading text-sm tracking-wider text-text-secondary mb-2">
                      {field.label}
                    </label>
                    <select
                      id={id}
                      name={field.name}
                      required={field.required}
                      className="w-full bg-secondary border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled>Select...</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                )
              }

              if (field.type === 'textarea') {
                return (
                  <div key={field.name}>
                    <label htmlFor={id} className="block font-heading text-sm tracking-wider text-text-secondary mb-2">
                      {field.label}
                    </label>
                    <textarea
                      id={id}
                      name={field.name}
                      required={field.required}
                      rows={4}
                      className="w-full bg-secondary border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>
                )
              }

              return (
                <div key={field.name}>
                  <label htmlFor={id} className="block font-heading text-sm tracking-wider text-text-secondary mb-2">
                    {field.label}
                  </label>
                  <input
                    id={id}
                    type={field.type}
                    name={field.name}
                    required={field.required}
                    className="w-full bg-secondary border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              )
            })}

            <button
              type="submit"
              disabled={submitting}
              className="relative overflow-hidden group w-full flex items-center justify-center gap-3 px-8 py-4 bg-accent font-heading text-lg tracking-widest text-white uppercase transition-transform duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
            >
              <span className="absolute inset-0 bg-accent-hover -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center gap-3">
                <Send className="w-5 h-5" />
                {submitting ? 'SENDING...' : 'SEND APPLICATION'}
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
