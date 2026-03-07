import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS } from '../data/content'
import SectionTitle from './ui/SectionTitle'
import useReveal from '../hooks/useReveal'

function CalendarIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16 animate-pulse-slow">
      <rect x="8" y="14" width="48" height="42" rx="6" fill="none" stroke="#F11E21" strokeWidth="2.5" />
      <line x1="8" y1="28" x2="56" y2="28" stroke="#F11E21" strokeWidth="2.5" />
      <line x1="20" y1="8" x2="20" y2="20" stroke="#F11E21" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="44" y1="8" x2="44" y2="20" stroke="#F11E21" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="42" r="5" fill="#F11E21" opacity="0.6" />
    </svg>
  )
}

function ClipboardIcon() {
  const pathRef = useRef(null)

  useEffect(() => {
    if (!pathRef.current) return
    const length = pathRef.current.getTotalLength()
    gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length })
    gsap.to(pathRef.current, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: pathRef.current,
        start: 'top 80%',
      },
    })
  }, [])

  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16">
      <rect x="12" y="8" width="40" height="48" rx="4" fill="none" stroke="#F11E21" strokeWidth="2.5" />
      <rect x="22" y="4" width="20" height="10" rx="3" fill="none" stroke="#F11E21" strokeWidth="2.5" />
      <path ref={pathRef} d="M22 28 L28 34 L42 22" fill="none" stroke="#F11E21" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="22" y1="42" x2="42" y2="42" stroke="#F11E21" strokeWidth="2" opacity="0.4" />
      <line x1="22" y1="48" x2="36" y2="48" stroke="#F11E21" strokeWidth="2" opacity="0.4" />
    </svg>
  )
}

function HeartbeatIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16">
      <polyline
        points="4,32 16,32 22,18 28,46 34,24 40,38 46,32 60,32"
        fill="none"
        stroke="#F11E21"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-heartbeat"
      />
    </svg>
  )
}

const icons = [CalendarIcon, ClipboardIcon, HeartbeatIcon]

export default function Process() {
  const revealRef = useReveal()

  return (
    <section className="py-24 md:py-32 bg-primary">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <SectionTitle title="HOW IT WORKS" subtitle="Three simple steps to start transforming." />

        <div ref={revealRef} className="space-y-16 md:space-y-24 max-w-4xl mx-auto">
          {PROCESS.map((step, i) => {
            const Icon = icons[i]
            const isEven = i % 2 === 1
            return (
              <div
                key={i}
                className={`reveal-up relative flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Giant faded step number */}
                <span className="absolute -top-8 left-0 md:left-auto font-heading text-[8rem] md:text-[12rem] text-white/[0.03] leading-none pointer-events-none select-none">
                  {step.step}
                </span>

                {/* Icon */}
                <div className="relative z-10 flex-shrink-0 w-24 h-24 rounded-2xl bg-secondary border border-white/5 flex items-center justify-center">
                  <Icon />
                </div>

                {/* Text */}
                <div className="relative z-10 text-center md:text-left">
                  <span className="font-mono text-sm text-accent tracking-wider">STEP {step.step}</span>
                  <h3 className="font-heading text-3xl md:text-4xl tracking-wider text-text-primary mt-2 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
