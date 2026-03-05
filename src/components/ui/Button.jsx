import { INSTAGRAM_URL } from '../../data/content'

export default function Button({ children, variant = 'primary', href, onClick }) {
  const isExternal = !href || href.startsWith('http')
  const target = href || INSTAGRAM_URL

  const base = 'relative overflow-hidden group inline-flex items-center justify-center px-8 py-4 font-heading text-lg tracking-widest transition-transform duration-300 hover:scale-[1.02] uppercase'

  const variants = {
    primary: 'bg-accent text-white',
    inverted: 'bg-primary text-text-primary',
  }

  const wipeColor = variant === 'primary' ? 'bg-accent-hover' : 'bg-secondary'

  const inner = (
    <>
      <span className={`absolute inset-0 ${wipeColor} -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out`} />
      <span className="relative z-10">{children}</span>
    </>
  )

  if (isExternal) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]}`}>
        {inner}
      </a>
    )
  }

  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        if (onClick) onClick()
      }}
      className={`${base} ${variants[variant]}`}
    >
      {inner}
    </a>
  )
}
